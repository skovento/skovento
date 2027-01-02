import { expect, test } from "@playwright/test";
test.describe("Interactive 3D", () => {
  test.use({
    reducedMotion: "no-preference",
    viewport: { width: 1440, height: 930 },
  });
  test("the active scene follows the reader and stops for reduced motion", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.goto("/");
    for (const stage of ["build", "grow", "launch", "finish"]) {
      const model = page.locator('[data-model="' + stage + '"]');
      await model.evaluate((el) =>
        el.scrollIntoView({ block: "center", behavior: "instant" }),
      );
      const canvas = model.locator("canvas");
      await expect(canvas).toBeVisible({ timeout: 9000 });
      await expect(model).toHaveClass(/ready/);
      await expect(page.locator("canvas")).toHaveCount(1);
      await page.mouse.move(900, 380);
      await page.waitForTimeout(1250);
      await page.screenshot({ path: "qa-output/live-" + stage + ".png" });
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.locator(".model.ready")).toHaveCount(0);
    await expect(page.locator("#contact h2")).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("a hero model follows the pointer and can be paused", async ({
    page,
  }) => {
    await page.goto("/about");
    const model = page.locator('[data-model="fold"]');
    const canvas = model.locator("canvas");
    await expect(model).toHaveClass(/ready/, { timeout: 9000 });
    const first = await canvas.screenshot();
    await page.mouse.move(1280, 260);
    await page.waitForTimeout(350);
    expect(first.equals(await canvas.screenshot())).toBeFalsy();
    await page.getByRole("button", { name: "Pause animations" }).click();
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(model.locator("img")).toBeVisible();
    await page.getByRole("button", { name: "Play animations" }).click();
    await expect(canvas).toBeVisible();
  });

  for (const [path, stage] of [
    ["/website-development", "web"],
    ["/seo-services", "search"],
    ["/social-media-marketing", "chat"],
  ])
    test(
      "the " + stage + " model renders live on " + path,
      async ({ page }) => {
        const errors: string[] = [];
        page.on("pageerror", (e) => errors.push(e.message));
        await page.goto(path);
        const model = page.locator('[data-model="' + stage + '"]').first();
        await expect(model).toHaveClass(/ready/, { timeout: 9000 });
        await page.waitForTimeout(600);
        await page.screenshot({ path: "qa-output/live-" + stage + ".png" });
        expect(errors).toEqual([]);
      },
    );
});
