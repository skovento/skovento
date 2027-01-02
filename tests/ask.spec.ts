import { expect, test } from "@playwright/test";
import { questions } from "../lib/questions";

test.describe("Homepage questions with motion enabled", () => {
  test.use({
    reducedMotion: "no-preference",
    viewport: { width: 1440, height: 900 },
  });

  test("each question is typed, answered, erased and followed by the next", async ({
    page,
  }) => {
    test.setTimeout(75000);
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.locator('#home [data-model="fold"]')).toHaveCount(0);
    const field = page.locator(".askField p");
    // The field is empty only for a moment, so record every state it passes through.
    await field.evaluate((el) => {
      const seen: string[] = [];
      Object.assign(window, { seen });
      new MutationObserver(() => seen.push(el.textContent ?? "")).observe(el, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    });
    const height = (await page.locator(".ask").boundingBox())!.height;
    for (const { question, answer, label } of questions) {
      await expect(field).toHaveText(question, { timeout: 12000 });
      await expect(page.locator(".askText")).toContainText(answer);
      await expect(page.getByRole("link", { name: label })).toBeVisible();
      expect((await page.locator(".ask").boundingBox())!.height).toBe(height);
    }
    await expect(field).toHaveText(questions[0].question, { timeout: 12000 });
    const seen = await page.evaluate(
      () => (window as unknown as { seen: string[] }).seen,
    );
    expect(seen.filter((text) => text === "")).toHaveLength(questions.length);
    // One letter at a time, forwards and backwards.
    for (let i = 1; i < seen.length; i++)
      expect(Math.abs(seen[i].length - seen[i - 1].length)).toBe(1);
    expect(errors).toEqual([]);
  });

  test("the answer waits for the pointer, and pausing stops the typing", async ({
    page,
  }) => {
    await page.goto("/");
    const field = page.locator(".askField p");
    await page.locator(".askAnswer").hover();
    await page.waitForTimeout(4500);
    await expect(field).toHaveText(questions[0].question);
    await page.getByRole("button", { name: questions[4].question }).click();
    await expect(field).toHaveText(questions[4].question, { timeout: 6000 });
    await page.mouse.move(300, 300);
    await expect(field).not.toHaveText(questions[4].question, {
      timeout: 6000,
    });
    await page.getByRole("button", { name: "Pause animations" }).click();
    const shown = await field.textContent();
    await page.waitForTimeout(3600);
    expect(await field.textContent()).toBe(shown);
    expect(questions.map(({ question }) => question)).toContain(shown);
  });
});

test("questions can be chosen without motion and lead to real pages", async ({
  page,
}) => {
  await page.goto("/");
  for (const { question, label, path } of questions) {
    await page.getByRole("button", { name: question }).click();
    await expect(page.locator(".askField p")).toHaveText(question);
    await expect(page.getByRole("link", { name: label })).toHaveAttribute(
      "href",
      path,
    );
  }
});
