import { test, expect } from "@playwright/test";

// STATUS: written, NOT RUN (needs `npm install` and a browser; none were available when written).

const visible = (page: import("@playwright/test").Page) => page.locator("body > div:visible").first();

test("home shows shop name, city and number", async ({ page }) => {
  await page.goto("/");
  const v = visible(page);
  await expect(v).toContainText("B Care Service");
  await expect(v).toContainText("Kolkata");
  await expect(v).toContainText("8910400530");
});

test("WhatsApp links include the country code", async ({ page }) => {
  await page.goto("/");
  const links = await visible(page).locator("a[href*='wa.me']").evaluateAll((els) => els.map((e) => e.getAttribute("href")));
  expect(links.length).toBeGreaterThan(0);
  for (const href of links) expect(href).toContain("wa.me/918910400530");
});

test("catalogue brand filter", async ({ page }) => {
  await page.goto("/spare-parts");
  const v = visible(page);
  await expect(v.locator("article")).toHaveCount(8);
  const brand = v.locator("#filter-brand, #m-brand");
  await brand.selectOption("Apple");
  await expect(v.locator("article")).toHaveCount(4);
});

test("home brand tile opens the filtered catalogue", async ({ page }) => {
  await page.goto("/spare-parts?brand=Samsung");
  await expect(visible(page).locator("article")).toHaveCount(2);
});

test("unknown page shows the 404 screen", async ({ page }) => {
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(visible(page)).toContainText("Page not found");
});
