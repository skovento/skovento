import { expect, test } from "@playwright/test";
import { faq, serviceGroups } from "../lib/content";

test.describe("Content before interactive effects load", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });

  test("the agency, services, contact links and FAQ are present in the HTML", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /Ahmedabad/i,
    );
    for (const group of serviceGroups) {
      await expect(page.locator("#" + group.id)).toContainText(group.title);
      for (const [name] of group.items) {
        await expect(page.locator("#" + group.id)).toContainText(name);
      }
    }
    await expect(page.locator('#contact a[href^="tel:"]')).toBeVisible();
    await expect(
      page.locator('#contact a[href^="https://wa.me/"]'),
    ).toBeVisible();
    const graph = JSON.parse(
      await page.locator('script[type="application/ld+json"]').innerText(),
    )["@graph"];
    const questions = graph.find(
      (item: Record<string, string>) => item["@type"] === "FAQPage",
    ).mainEntity;
    for (const [i, [question, answer]] of faq.entries()) {
      const item = page.locator("#faq details").nth(i);
      await expect(item.locator("summary")).toHaveText(question);
      await item.locator("summary").click();
      await expect(item.locator("p")).toBeVisible();
      await expect(item.locator("p")).toHaveText(answer);
      expect(questions[i]).toMatchObject({
        name: question,
        acceptedAnswer: { text: answer },
      });
    }
  });
});

test.describe("Standard motion on a phone", () => {
  test.use({
    reducedMotion: "no-preference",
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  test("visitors can navigate and read services while animations are enabled", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toBeInViewport();
    await page.locator('main a[href="#grow"]').first().tap();
    await expect(page.locator("#grow h2")).toBeInViewport();
    await expect(page.locator("#grow h2")).toHaveText(serviceGroups[1].title);
    expect(errors).toEqual([]);
  });
});
