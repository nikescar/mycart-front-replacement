import { expect, test } from "@playwright/test";

test.describe("Site Page Views", () => {
  test("should display home page with products", async ({ page }) => {
    await page.goto("/");

    const productCard = page.locator('[data-testid="product-card"]').first();
    await productCard.waitFor({ timeout: 10000 });

    await expect(page.getByRole("heading", { name: /Products/ })).toBeVisible();

    const count = await page.locator('[data-testid="product-card"]').count();
    expect(count).toBeGreaterThan(0);
  });

  test("should navigate to product detail page", async ({ page }) => {
    await page.goto("/");

    const productCard = page.locator('[data-testid="product-card"]').first();
    await productCard.waitFor({ timeout: 10000 });

    await productCard.locator("a").first().click();

    await page.waitForURL("**/products/**", { timeout: 5000 });

    await expect(
      page
        .locator("button")
        .filter({ hasText: /ADD|REMOVE/ })
        .first(),
    ).toBeVisible();
  });

  test("should display cart page", async ({ page }) => {
    await page.goto("/cart");

    await expect(page.locator("h1")).toBeVisible();
  });

  test("should navigate to cart from header", async ({ page }) => {
    await page.goto("/");

    await page.locator('a[href="/cart"]').click();

    await page.waitForURL("**/cart", { timeout: 5000 });
    expect(page.url()).toContain("/cart");
  });
});
