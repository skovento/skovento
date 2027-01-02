import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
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

type Value = string | number;
type Row = Record<string, unknown>;
type Run = (sql: string, args: Value[]) => Promise<Row[]>;

const schema = [
  `CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL, business TEXT NOT NULL,
    goal TEXT NOT NULL, details TEXT NOT NULL, created INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'New'
  )`,
  "CREATE TABLE IF NOT EXISTS attempts (bucket TEXT PRIMARY KEY, hits INTEGER NOT NULL, expires INTEGER NOT NULL)",
];

/**
 * A hosted libSQL (Turso) database when TURSO_DATABASE_URL is set, otherwise a SQLite
 * file. Both take the same SQL. Serverless hosts such as Vercel need the hosted one,
 * because their disk is read-only.
 */
async function open(): Promise<Run> {
  const url = process.env.TURSO_DATABASE_URL?.trim();
  let run: Run;
  if (url) {
    const { createClient } = await import("@libsql/client/web");
    const client = createClient({
      url,
      authToken: process.env.TURSO_AUTH_TOKEN?.trim(),
      fetch: (request: Request) =>
        fetch(request, { signal: AbortSignal.timeout(10000) }),
    });
    run = async (sql, args) => (await client.execute({ sql, args })).rows;
  } else {
    const { DatabaseSync } = await import("node:sqlite");
    const path = resolve(
      process.env.SKOVENTO_DB_PATH || "data/skovento.sqlite",
    );
    mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
    const database = new DatabaseSync(path);
    database.exec("PRAGMA busy_timeout = 5000; PRAGMA journal_mode = WAL;");
    run = async (sql, args) => database.prepare(sql).all(...args) as Row[];
  }
  for (const sql of schema) await run(sql, []);
  return run;
}

let connection: Promise<Run> | undefined;

/** Runs one SQL statement and returns its rows. Throws if there is no database. */
export async function query<T = Row>(sql: string, ...args: Value[]) {
  connection ??= open().catch((error) => {
    connection = undefined;
    throw error;
  });
  return (await (
    await connection
  )(sql, args)) as T[];
}

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

// Counts requests while the database, which normally does, cannot be reached.
const memory = new Map<string, { hits: number; expires: number }>();

export async function limited(action: "login" | "submit") {
  const h = await headers();
  // Only trust forwarding headers if the proxy overwrites them. Vercel always does.
  const trusted = process.env.TRUST_PROXY === "1" || process.env.VERCEL === "1";
  const ip = trusted ? h.get("x-real-ip") : null;
  const bucket = action + digest(ip || "local").toString("hex");
  const now = Date.now();
  const limit = action === "login" || ip ? 8 : 100;
  try {
    await query("DELETE FROM attempts WHERE expires <= ?", now);
    const [row] = await query(
      "INSERT INTO attempts VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET hits=hits+1 RETURNING hits",
      bucket,
      now + 600000,
    );
    return Number(row?.hits) > limit;
  } catch {
    for (const [key, { expires }] of memory)
      if (expires <= now) memory.delete(key);
    const entry = memory.get(bucket) ?? { hits: 0, expires: now + 600000 };
    entry.hits++;
    memory.set(bucket, entry);
    return entry.hits > Math.min(limit, 30);
  }
}

const cookieName = "skovento_session";

/**
 * The session is a signed expiry time, so signing in works without the database.
 * Changing ADMIN_PASSWORD ends every session.
 */
function sign(expires: string) {
  return createHmac("sha256", process.env.ADMIN_PASSWORD!)
    .update("admin-session:" + expires)
    .digest("hex");
}

export function adminReady() {
  return (process.env.ADMIN_PASSWORD?.length ?? 0) >= 16;
}

export async function isAdmin() {
  const [expires, signature] =
    (await cookies()).get(cookieName)?.value.split(".") ?? [];
  if (!adminReady() || !signature || !(Number(expires) > Date.now()))
    return false;
  return timingSafeEqual(digest(signature), digest(sign(expires)));
}

export async function startSession(password: string) {
  if (
    !adminReady() ||
    !timingSafeEqual(digest(password), digest(process.env.ADMIN_PASSWORD!))
  )
    return false;
  const maxAge = 8 * 60 * 60;
  const expires = String(Date.now() + maxAge * 1000);
  const host = (await headers()).get("host")?.split(":")[0];
  (await cookies()).set(cookieName, expires + "." + sign(expires), {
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
  (await cookies()).set(cookieName, "", { maxAge: 0, path: "/admin" });
}
