import { expect, test } from "@playwright/test";

test.describe("Delete from Cart", () => {
  test("should remove product from cart page", async ({ page }) => {
    await page.goto("/");

    const productCard = page.locator('[data-testid="product-card"]').first();
    await productCard.waitFor({ timeout: 10000 });

    await productCard.locator("button", { hasText: "ADD" }).click();
    await expect(productCard.locator("button", { hasText: "REMOVE" })).toBeVisible({ timeout: 5000 });

    await page.goto("/cart");

    const cartItems = page.locator('[data-testid="cart-item"]');
    const initialCount = await cartItems.count();
    expect(initialCount).toBeGreaterThan(0);

    await cartItems.first().getByRole("button", { name: "Remove item" }).click();

    await expect(cartItems).toHaveCount(initialCount - 1, { timeout: 3000 });
  });

  test("should show empty cart message when all items removed", async ({ page }) => {
    await page.goto("/");

    const productCard = page.locator('[data-testid="product-card"]').first();
    await productCard.waitFor({ timeout: 10000 });

    await productCard.locator("button", { hasText: "ADD" }).click();
    await expect(productCard.locator("button", { hasText: "REMOVE" })).toBeVisible({ timeout: 5000 });

    await page.goto("/cart");

    const cartItems = page.locator('[data-testid="cart-item"]');
    while ((await cartItems.count()) > 0) {
      await cartItems.first().getByRole("button", { name: "Remove item" }).click();
      await page.waitForTimeout(300);
    }

    await expect(page.getByText(/empty/i)).toBeVisible();
  });

  test("should update cart total after removing item", async ({ page }) => {
    await page.goto("/");

    const productCards = page.locator('[data-testid="product-card"]');
    await productCards.first().waitFor({ timeout: 10000 });

    // Add at least 2 paid products so removing one changes the total
    let added = 0;
    const count = await productCards.count();
    for (let i = 0; i < count && added < 2; i++) {
      const card = productCards.nth(i);
      const isFree = await card.locator("text=FREE").isVisible();
      if (isFree) continue;
      const addBtn = card.locator("button", { hasText: "ADD" });
      if (await addBtn.isVisible()) {
        await addBtn.click();
        await expect(card.locator("button", { hasText: "REMOVE" })).toBeVisible({ timeout: 5000 });
        added++;
      }
    }

    if (added < 2) {
      test.skip();
      return;
    }

    await page.goto("/cart");

    const totalElement = page.locator('[data-testid="cart-total"]');
    const initialTotal = await totalElement.textContent();

    await page.locator('[data-testid="cart-item"]').first().getByRole("button", { name: "Remove item" }).click();

    await page.waitForTimeout(500);

    const newTotal = await totalElement.textContent();
    expect(newTotal).not.toBe(initialTotal);
  });
});
