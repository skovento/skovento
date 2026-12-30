import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import type { FullConfig } from "@playwright/test";

// Spawn Node directly so Windows can stop the server without terminating a shell tree.
export default async function setup(config: FullConfig) {
  const url = config.projects[0].use.baseURL!;
  const port = new URL(url).port;
  if (await fetch(url).catch(() => null))
    throw new Error("Test port already in use. Set QA_PORT to a free port.");
  const password = randomUUID();
  process.env.QA_PASSWORD = password;
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", port],
    {
      env: {
        ...process.env,
        ADMIN_PASSWORD: password,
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
      };
    }
    await delay(300);
  }
  server.kill();
  throw new Error("Next.js did not start in time.");
}
