import { test, expect } from "@playwright/test";
import { site, faq } from "../lib/content";

test("mobile and desktop layout, navigation and form choices", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  for (const width of [1440, 1280, 1024, 910, 768, 390, 320]) {
    await page.setViewportSize({ width, height: width > 800 ? 960 : 844 });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: "qa-output/" + width + ".png" });
    if (width === 1440 || width === 390)
      await page.screenshot({
        path: "qa-output/full-" + width + ".png",
        fullPage: true,
      });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
  await page.getByLabel("Open menu").click();
  await page.getByRole("button", { name: "Services" }).click();
  await page
    .locator("#nav")
    .getByRole("link", { name: "All services", exact: true })
    .click();
  await expect(page).toHaveURL(/#services$/);
  await page.getByText("Get my marketing plan", { exact: true }).click();
  await expect(page.locator("#goal")).toHaveValue("Digital marketing");
  await page.getByText(faq[0][0]).click();
  await expect(page.getByText(faq[0][1])).toBeVisible();
  expect(errors).toEqual([]);
});

test("validated enquiry, protected dashboard, filtering, status and sign-out", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByText("I need something built").click();
  await expect(page).toHaveURL(/#build$/);
  await page.getByText("Get my development quote").click();
  await page.getByLabel("Your name").fill("QA Business Owner");
  await page.getByLabel("Phone number").fill("invalid");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.locator("form").getByRole("alert")).toContainText("phone");
  await page.getByLabel("Phone number").fill("+91 90000 00001");
  await page.getByLabel("Project details").fill("Catalogue and order form");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("status")).toContainText("received");
  const response = await page.goto("/admin");
  expect(response?.headers()["x-robots-tag"]).toContain("noindex");
  expect(await response?.text()).not.toContain("QA Business Owner");
  await page.getByLabel("Admin password").fill("wrong");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.locator("form").getByRole("alert")).toContainText(
    "Incorrect",
  );
  await page.getByLabel("Admin password").fill(process.env.QA_PASSWORD!);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByText("QA Business Owner")).toBeVisible();
  await expect(page.getByText("Website development")).toBeVisible();
  const lead = page.getByLabel("Status for QA Business Owner", { exact: true });
  await lead.first().click();
  await page.getByRole("option", { name: "Qualified" }).click();
  await expect(page.getByText("Saved", { exact: true })).toBeVisible();
  await page.reload();
  await expect(lead).toHaveText("Qualified");
  // The list works from the keyboard and Escape leaves the value alone.
  await lead.focus();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("listbox")).toHaveCount(0);
  await expect(lead).toHaveText("Qualified");
  await lead.click();
  await page.screenshot({ path: "qa-output/admin-wide.png" });
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 375, height: 812 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
  await page.screenshot({ path: "qa-output/admin.png", fullPage: true });
  const filter = page.getByLabel("Filter by status", { exact: true });
  await filter.click();
  await page.getByRole("option", { name: /^Won/ }).click();
  await expect(page).toHaveURL(/status=Won/);
  await expect(page.getByText("No matching enquiries.")).toBeVisible();
  await page.getByText("Sign out").click();
  await expect(page.getByLabel("Admin password")).toBeVisible();
});

test("public discovery and install resources", async ({
  page,
  request,
  context,
}) => {
  await page.goto("/");
  expect(
    await page
      .locator("link[rel=canonical]")
      .evaluate((el) => (el as HTMLLinkElement).href),
  ).toBe(site + "/");
  const data = JSON.parse(
    await page.locator("script[type='application/ld+json']").innerText(),
  );
  expect(data["@graph"].at(-1).mainEntity).toHaveLength(faq.length);
  await expect(page.locator("details")).toHaveCount(faq.length);
  for (const path of [
    "/llms.txt",
    "/sitemap.xml",
    "/robots.txt",
    "/social.png",
    "/fold.webp",
    "/apple-touch-icon.png",
  ]) {
    expect((await request.get(path)).ok()).toBeTruthy();
  }
  for (const path of ["/index.html", "/services.html", "/contact.html"]) {
    expect((await request.get(path, { maxRedirects: 0 })).status()).toBe(308);
  }
  const manifest = await (await request.get("/manifest.webmanifest")).json();
  expect(manifest.display).toBe("standalone");
  for (const icon of manifest.icons)
    expect((await request.get(icon.src)).ok()).toBeTruthy();
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText("You’re offline.")).toBeVisible();
});

test("Chrome can install the app outside private browsing", async ({
  playwright,
  baseURL,
}) => {
  const profile = await playwright.chromium.launchPersistentContext("", {
    channel: process.env.CHROME_CHANNEL || "chrome",
    baseURL,
  });
  try {
    const page = await profile.newPage();
    await page.goto("/");
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
    });
    const cdp = await profile.newCDPSession(page);
    const report = await cdp.send("Page.getInstallabilityErrors");
    expect(report.installabilityErrors).toEqual([]);
  } finally {
    await profile.close();
  }
});
