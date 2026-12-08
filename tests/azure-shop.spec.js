import { test, expect } from "@playwright/test";

const url = "http://localhost:5173";

test("shop lists products from API", async ({ page }) => {
  await page.goto(`${url}/shop`);

  await expect(page.locator(".shop-card").first()).toBeVisible();
  await expect(
    page.locator(".shop-card").first().getByRole("heading"),
  ).toBeVisible();
});

test("product details open from shop", async ({ page }) => {
  await page.goto(`${url}/shop`);

  await expect(page.locator(".shop-card").first()).toBeVisible();
  await page.locator(".shop-card").first().getByRole("link").click();

  await expect(page).toHaveURL(`${url}/product`);
  await expect(
    page
      .locator(".product-details")
      .getByRole("button", { name: "Add to cart" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Back to shop" })).toBeVisible();
});

test("product can be added to and removed from cart", async ({ page }) => {
  await page.goto(`${url}/shop`);

  await expect(page.locator(".shop-card").first()).toBeVisible();
  await page
    .locator(".shop-card")
    .first()
    .getByRole("button", { name: "Add to cart" })
    .click();
  await expect(page.locator(".shop-message").first()).toBeVisible();

  await page.locator('.navbar-right a[href="/cart"]').click();
  await expect(page.locator(".cart-item").first()).toBeVisible();

  await page
    .locator(".cart-item")
    .first()
    .getByRole("button", { name: "Remove" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Your cart is empty" }),
  ).toBeVisible();
});

test("checkout details can be filled without placing an order", async ({
  page,
}) => {
  await page.goto(`${url}/shop`);

  await expect(page.locator(".shop-card").first()).toBeVisible();
  await page
    .locator(".shop-card")
    .first()
    .getByRole("button", { name: "Add to cart" })
    .click();
  await page.locator('.navbar-right a[href="/cart"]').click();
  await page.getByRole("link", { name: "Proceed to checkout" }).click();

  await expect(page.getByRole("heading", { name: "Checkout" })).toBeVisible();

  const date = new Date();
  date.setDate(date.getDate() + 3);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const pickupDate = `${year}-${month}-${day}`;

  await page.locator('input[type="date"]').fill(pickupDate);
  await page.getByRole("button", { name: "14:00–15:00" }).click();
  await page.getByRole("button", { name: "Save and continue" }).click();

  await page.getByPlaceholder("Enter your name").fill("Test Customer");
  await page.getByPlaceholder("Enter your email").fill("test@example.com");
  await page.getByPlaceholder("Enter your phone number").fill("0401234567");
  await page.getByRole("button", { name: "Save and continue" }).click();

  await expect(page.getByRole("button", { name: "Place order" })).toBeEnabled();
});

test("gallery image can be opened and closed", async ({ page }) => {
  await page.goto(url);

  await expect(page.locator(".gallery-container button").first()).toBeVisible();
  await page.locator(".gallery-container button").first().click();
  await expect(
    page.getByRole("img", { name: "Enlarged gallery image" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Close image" }).click();
  await expect(
    page.getByRole("img", { name: "Enlarged gallery image" }),
  ).toHaveCount(0);
});
