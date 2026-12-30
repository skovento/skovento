import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { statuses, type Goal } from "./content";

export type Lead = {
  id: number;
  name: string;
  phone: string;
  business: string;
  goal: Goal;
  details: string;
  created: number;
  status: (typeof statuses)[number];
};
let connection: DatabaseSync | undefined;

export function db() {
  if (connection) return connection;
  const path = resolve(process.env.SKOVENTO_DB_PATH || "data/skovento.sqlite");
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const database = new DatabaseSync(path);
  database.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL, business TEXT NOT NULL,
      goal TEXT NOT NULL, details TEXT NOT NULL, created INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'New'
    );
    CREATE TABLE IF NOT EXISTS sessions (digest TEXT PRIMARY KEY, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS attempts (bucket TEXT PRIMARY KEY, hits INTEGER NOT NULL, expires INTEGER NOT NULL);
  `);
  connection = database;
  return database;
}

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

export async function limited(action: "login" | "submit") {
  const h = await headers();
  // Only trust forwarding headers if the proxy overwrites them.
  const ip = process.env.TRUST_PROXY === "1" ? h.get("x-real-ip") : null;
  const bucket = action + digest(ip || "local").toString("hex");
  const now = Date.now();
  db().prepare("DELETE FROM attempts WHERE expires <= ?").run(now);
  const result = db()
    .prepare(
      `
    INSERT INTO attempts VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET hits=hits+1 RETURNING hits
  `,
    )
    .get(bucket, now + 600000);
  return Number(result?.hits) > (action === "login" ? 8 : ip ? 8 : 100);
}

const cookieName = "skovento_session";
function sessionId(token: string) {
  return digest(token + ":" + process.env.ADMIN_PASSWORD).toString("hex");
}

export async function isAdmin() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token || !process.env.ADMIN_PASSWORD) return false;
  return Boolean(
    db()
      .prepare("SELECT 1 FROM sessions WHERE digest=? AND expires>?")
      .get(sessionId(token), Date.now()),
  );
}

export async function startSession(password: string) {
  const secret = process.env.ADMIN_PASSWORD;
  if (
    !secret ||
    secret.length < 16 ||
    !timingSafeEqual(digest(password), digest(secret))
  )
    return false;
  const token = randomBytes(32).toString("hex");
  const maxAge = 8 * 60 * 60;
  db().prepare("DELETE FROM sessions WHERE expires<=?").run(Date.now());
  db()
    .prepare("INSERT INTO sessions VALUES (?,?)")
    .run(sessionId(token), Date.now() + maxAge * 1000);
  const host = (await headers()).get("host")?.split(":")[0];
  (await cookies()).set(cookieName, token, {
    maxAge,
    httpOnly: true,
    sameSite: "strict",
    path: "/admin",
    secure:
      process.env.NODE_ENV === "production" &&
      host !== "localhost" &&
      host !== "127.0.0.1",
  });
  return true;
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (token)
    db().prepare("DELETE FROM sessions WHERE digest=?").run(sessionId(token));
  jar.set(cookieName, "", { maxAge: 0, path: "/admin" });
}
