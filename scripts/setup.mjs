import { randomBytes } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";

if (existsSync(".env.local")) {
  console.log("Keeping existing .env.local. Check ADMIN_PASSWORD there.");
} else {
  writeFileSync(
    ".env.local",
    "ADMIN_PASSWORD=" + randomBytes(24).toString("base64url") + "\n",
    { flag: "wx", mode: 0o600 },
  );
  console.log(
    "Generated the admin password in .env.local. Restart Next.js to load it.",
  );
}
