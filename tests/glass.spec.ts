import { expect, test } from "@playwright/test";

test.describe("Glass interactions with motion enabled", () => {
  test.use({
    reducedMotion: "no-preference",
    viewport: { width: 1440, height: 900 },
  });

  test("services reveal their own scene on hover and keyboard focus", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    for (const [path, list] of [
      ["/", "#build"],
      ["/paid-ads", ".service"],
    ]) {
      await page.goto(path);
      const offers = page.locator(list + " .offer");
      const card = page.locator(list + " .sceneCard");
      await offers.first().scrollIntoViewIfNeeded();
      await page.waitForTimeout(900);
      await expect(card).toHaveCount(0);
      const seen = new Set<string>();
      for (const i of [0, 1, 2]) {
        await offers.nth(i).hover();
        await expect(card).toHaveCount(1);
        await expect(offers.nth(i)).toHaveClass(/active/);
        seen.add(await card.locator("svg").innerHTML());
      }
      expect(seen.size).toBe(3);
      await page.mouse.move(5, 450);
      await expect(card).toHaveCount(0);
    }
    await page.goto("/");
    await page.locator("#build .offer a").first().focus();
    await expect(page.locator("#build .sceneCard")).toHaveCount(1);
    expect(errors).toEqual([]);
  });

  test("the services menu opens on hover and a click keeps it open", async ({
    page,
  }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "Services" });
    await button.hover();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await page.mouse.move(700, 800);
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await button.click();
    await page.mouse.move(700, 800);
    await page.waitForTimeout(400);
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("aria-expanded", "false");
  });

  test("the wheel scrolls smoothly and headings keep their text", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/lenis/);
    const title = await page.locator("#faq h2").textContent();
    await page.mouse.move(700, 500);
    await page.mouse.wheel(0, 900);
    await page.waitForTimeout(120);
    const early = await page.evaluate(() => scrollY);
    await page.waitForTimeout(1400);
    const late = await page.evaluate(() => scrollY);
    expect(early).toBeLessThan(late);
    expect(late).toBeGreaterThan(800);
    await page
      .locator('main a[href="#grow"]')
      .first()
      .evaluate((a) => (a as HTMLElement).click());
    await expect(page.locator("#grow h2")).toBeInViewport({ timeout: 6000 });
    await page.locator("#faq").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1800);
    expect(await page.locator("#faq h2").textContent()).toBe(title);
  });
});

test("tabs work with the mouse and keyboard", async ({ page }) => {
  await page.goto("/");
  const tabs = page.locator("#start").getByRole("tab");
  await expect(page.locator("#start").getByRole("tabpanel")).toHaveCount(1);
  await tabs.nth(1).click();
  await expect(page.locator("#start").getByRole("tabpanel")).toContainText(
    "Review my website",
  );
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(2)).toBeFocused();
  await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await page
    .locator("#start")
    .getByRole("link", { name: "Explore my idea" })
    .click();
  await expect(page.locator("#goal")).toHaveValue("Software & automation");
});
