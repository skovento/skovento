import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import { createServer, type AddressInfo } from "node:net";
import { setTimeout as delay } from "node:timers/promises";
import type { FullConfig } from "@playwright/test";

/** A small SMTP server that writes the messages it receives to the QA_INBOX file. */
async function inbox() {
  const file = "qa-output/" + randomUUID() + ".eml";
  mkdirSync("qa-output", { recursive: true });
  writeFileSync(file, "");
  process.env.QA_INBOX = file;
  const server = createServer((socket) => {
    let reading = false;
    let pending = "";
    socket.on("error", () => {});
    socket.write("220 test\r\n");
    socket.on("data", (data) => {
      pending += data;
      let end;
      while ((end = pending.indexOf("\r\n")) >= 0) {
        const line = pending.slice(0, end);
        pending = pending.slice(end + 2);
        if (reading || /^(AUTH|RCPT)/.test(line))
          appendFileSync(file, line + "\n");
        if (reading) {
          if (line !== ".") continue;
          reading = false;
          socket.write("250 stored\r\n");
        } else if (line.startsWith("EHLO"))
          socket.write("250-test\r\n250 AUTH PLAIN\r\n");
        else if (line.startsWith("AUTH")) socket.write("235 ok\r\n");
        else if (line === "DATA") {
          reading = true;
          socket.write("354 go\r\n");
        } else if (line === "QUIT") socket.end("221 bye\r\n");
        else socket.write("250 ok\r\n");
      }
    });
  });
  await new Promise<void>((ready) => server.listen(0, "127.0.0.1", ready));
  return {
    port: (server.address() as AddressInfo).port,
    close: () => server.close(),
  };
}

// Spawn Node directly so Windows can stop the server without terminating a shell tree.
export default async function setup(config: FullConfig) {
  const url = config.projects[0].use.baseURL!;
  const port = new URL(url).port;
  if (await fetch(url).catch(() => null))
    throw new Error("Test port already in use. Set QA_PORT to a free port.");
  const password = randomUUID();
  process.env.QA_PASSWORD = password;
  const mail = await inbox();
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", port],
    {
      env: {
        ...process.env,
        ADMIN_PASSWORD: password,
        // Never send real email from a test, whatever .env.local contains.
        SMTP_HOST: "127.0.0.1",
        SMTP_PORT: String(mail.port),
        SMTP_USER: "site@example.test",
        SMTP_PASS: "abcd efgh ijkl mnop",
        ENQUIRY_TO: "one@example.test, two@example.test",
        // Set QA_TURSO_URL to run the same tests against a libSQL server.
        TURSO_DATABASE_URL: process.env.QA_TURSO_URL ?? "",
        TURSO_AUTH_TOKEN: process.env.QA_TURSO_TOKEN ?? "",
        SKOVENTO_DB_PATH: "qa-output/" + randomUUID() + ".sqlite",
      },
      stdio: "inherit",
      windowsHide: true,
    },
  );
  for (let i = 0; i < 100; i++) {
    if (server.exitCode !== null)
      throw new Error("Next.js exited. Run npm run build before the tests.");
    if ((await fetch(url).catch(() => null))?.ok) {
      return async () => {
        server.kill();
        mail.close();
      };
    }
    await delay(300);
  }
  server.kill();
  throw new Error("Next.js did not start in time.");
}
