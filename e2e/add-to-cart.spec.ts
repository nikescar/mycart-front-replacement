import { expect, test } from "@playwright/test";

test.describe("Add to Cart from Product List", () => {
  test("should add product to cart from product list page", async ({ page }) => {
    await page.goto("/");

    const productCard = page.locator('[data-testid="product-card"]').first();
    await productCard.waitFor({ timeout: 10000 });

    const addButton = productCard.locator("button", { hasText: "ADD" });
    await addButton.click();

    await expect(productCard.locator("button", { hasText: "REMOVE" })).toBeVisible({ timeout: 5000 });
  });

  test("should toggle product in cart on repeated clicks", async ({ page }) => {
    await page.goto("/");

    const productCard = page.locator('[data-testid="product-card"]').first();
    await productCard.waitFor({ timeout: 10000 });

    const addButton = productCard.locator("button", { hasText: "ADD" });
    await addButton.click();

    await expect(productCard.locator("button", { hasText: "REMOVE" })).toBeVisible({ timeout: 5000 });

    const removeButton = productCard.locator("button", { hasText: "REMOVE" });
    await removeButton.click();

    await expect(productCard.locator("button", { hasText: "ADD" })).toBeVisible({ timeout: 5000 });
  });
});

test.describe("Add to Cart from Product Detail", () => {
  test("should add product to cart from product detail page", async ({ page }) => {
    await page.goto("/");

    const productCard = page.locator('[data-testid="product-card"]').first();
    await productCard.waitFor({ timeout: 10000 });

    await productCard.locator("a").first().click();
    await page.waitForURL("**/products/**", { timeout: 5000 });

    const addButton = page.locator("button", { hasText: "ADD" }).first();
    await addButton.click();

    await expect(page.locator("button", { hasText: "REMOVE" }).first()).toBeVisible({ timeout: 5000 });
  });

  test("should reflect cart state when navigating back to list", async ({ page }) => {
    await page.goto("/");

    const productCard = page.locator('[data-testid="product-card"]').first();
    await productCard.waitFor({ timeout: 10000 });

    const addButton = productCard.locator("button", { hasText: "ADD" });
    await addButton.click();
    await expect(productCard.locator("button", { hasText: "REMOVE" })).toBeVisible({ timeout: 5000 });

    await productCard.locator("a").first().click();
    await page.waitForURL("**/products/**", { timeout: 5000 });

    await expect(page.locator("button", { hasText: "REMOVE" }).first()).toBeVisible();

    await page.goBack();

    const productCardAgain = page.locator('[data-testid="product-card"]').first();
    await expect(productCardAgain.locator("button", { hasText: "REMOVE" })).toBeVisible({ timeout: 5000 });
  });
});
