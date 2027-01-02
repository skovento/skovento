import { expect, test } from "@playwright/test";
import { site } from "../lib/content";
import { services } from "../lib/services";
import { caseStudies } from "../lib/case-studies";

const paths = [
  ...services.map(({ slug }) => "/" + slug),
  "/about",
  "/contact",
  "/case-studies",
  ...caseStudies.map(({ slug }) => "/case-studies/" + slug),
];

test("every page has its own title, one H1, valid links and no overflow", async ({
  page,
  request,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const titles = new Set<string>();
  const links = new Set<string>();
  for (const path of ["/", ...paths]) {
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    titles.add(await page.title());
    expect((await page.title()).length, path).toBeLessThanOrEqual(70);
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      path === "/" ? new RegExp("^" + site + "/?$") : site + path,
    );
    for (const width of [1440, 1024, 910, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path + " at " + width,
      ).toBe(width);
    }
    for (const href of await page
      .locator("a[href]")
      .evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href)))
      if (href.startsWith("http://127.0.0.1")) links.add(href);
  }
  expect(titles.size).toBe(paths.length + 1);
  for (const href of links) {
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
    const id = new URL(href).hash.slice(1);
    if (id) expect(await response.text(), href).toContain(`id="${id}"`);
  }
  expect(errors).toEqual([]);
});

test("service actions choose the right enquiry and FAQ data matches the page", async ({
  page,
}) => {
  for (const service of services) {
    await page.goto("/" + service.slug);
    await expect(page.locator("#goal")).toHaveValue(service.goal);
    for (const section of service.sections) {
      await expect(
        page.getByRole("heading", { name: section.title, exact: true }),
      ).toBeVisible();
      if (!section.action || !("goal" in section.action)) continue;
      await page
        .locator("main")
        .getByRole("link", { name: section.action.label, exact: true })
        .click();
      await expect(page.locator("#goal")).toHaveValue(section.action.goal);
    }
    const graph = JSON.parse(
      await page.locator("script[type='application/ld+json']").innerText(),
    )["@graph"];
    const questions = graph.at(-1).mainEntity;
    expect(questions).toHaveLength(service.faq.length);
    for (const [i, item] of questions.entries()) {
      const details = page.locator("#faq details").nth(i);
      await expect(details.locator("summary")).toHaveText(item.name);
      expect(await details.locator("p").textContent()).toBe(
        item.acceptedAnswer.text,
      );
    }
  }
});

test("the contact page saves an enquiry", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.locator(".contactList")).toContainText("70964 86515");
  await expect(
    page.locator('.contactList a[href="mailto:contact@skovento.com"]'),
  ).toBeVisible();
  await expect(page.locator(".contactList")).not.toContainText("Location");
  await page.getByLabel("Your name").fill("QA Contact Page");
  await page.getByLabel("Phone number").fill("+91 90000 00002");
  await page
    .getByLabel("How can we help?")
    .selectOption("Social media marketing");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("status")).toContainText("received");
});

test("the menu opens service pages and old addresses redirect", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/about");
  await page.getByLabel("Open menu").click();
  await page.getByRole("button", { name: "Services" }).click();
  await page
    .locator("#nav")
    .getByRole("link", { name: "SEO services" })
    .click();
  await expect(page).toHaveURL(/\/seo-services$/);
  await expect(page.locator("#nav")).toBeHidden();
  for (const [from, to] of [
    ["/contact.html", "/contact"],
    ["/website-design.html", "/website-development"],
    ["/seo-services.html", "/seo-services"],
    ["/google-ads.html", "/paid-ads"],
    ["/meta-ads.html", "/social-media-marketing#paid-social"],
    ["/local-seo.html", "/seo-services#local-seo"],
    ["/ai-search-optimization.html", "/seo-services#ai-search"],
    ["/ecommerce-development.html", "/website-development#website-types"],
  ]) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.headers().location, from).toBe(to);
  }
  expect((await request.get("/not-a-service")).status()).toBe(404);
});
