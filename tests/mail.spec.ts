import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const raw = () => readFileSync(process.env.QA_INBOX!, "utf8");
/** Joins the lines that email encoding wraps. */
const inbox = () => raw().replace(/=\n/g, "");

test("an enquiry is emailed to every address and the dashboard can send a test", async ({
  page,
}) => {
  await page.goto("/contact");
  await page.getByLabel("Your name").fill("QA <b>Mail</b>");
  await page.getByLabel("Phone number").fill("90000 00003");
  await page.getByLabel("How can we help?").selectOption("SEO & local search");
  await page.getByLabel("Project details").fill("Rank my shop");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("status")).toContainText("received");
  await expect.poll(inbox).toContain("Rank my shop");
  const mail = inbox();
  for (const to of ["one", "two"])
    expect(mail).toContain(`RCPT TO:<${to}@example.test>`);
  // The spaces Google shows in an App Password are removed.
  const login = raw().match(/AUTH PLAIN (\S+)/)![1];
  expect(Buffer.from(login, "base64").toString()).toBe(
    "\0site@example.test\0abcdefghijklmnop",
  );
  expect(mail).toContain("https://wa.me/919000000003");
  expect(mail).toContain("&lt;b&gt;Mail&lt;/b&gt;");
  expect(mail).toContain("Saved in the dashboard");

  await page.goto("/admin");
  await page.getByLabel("Admin password").fill(process.env.QA_PASSWORD!);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByText("QA <b>Mail</b>")).toBeVisible();
  await page.getByRole("button", { name: "Send test email" }).click();
  await expect(page.locator(".alerts [role=status]")).toContainText(
    "two@example.test",
  );
  await expect.poll(inbox).toContain("Enquiry emails are working");
  await page.screenshot({ path: "qa-output/admin-mail.png" });
});
