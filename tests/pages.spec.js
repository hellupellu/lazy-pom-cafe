import { test, expect } from "@playwright/test";

const url = "http://localhost:5173";

test("shop page opens from navigation", async ({ page }) => {
  await page.goto(url);

  await page.locator('.navbar-right a[href="/shop"]').click();

  await expect(page).toHaveURL(`${url}/shop`);
  await expect(page.getByRole("heading", { name: "Our Shop" })).toBeVisible();
});

test("shop category buttons work", async ({ page }) => {
  await page.goto(`${url}/shop`);

  await page.getByRole("button", { name: "For Dogs" }).click();
  await expect(page.getByRole("button", { name: "For Dogs" })).toHaveClass(
    /active/,
  );
  await page.getByRole("button", { name: "For Humans" }).click();
  await expect(page.getByRole("button", { name: "For Humans" })).toHaveClass(
    /active/,
  );
});

test("product information can be opened", async ({ page }) => {
  await page.goto(`${url}/shop`);

  await page.getByRole("button", { name: /Product information/ }).click();

  await expect(page.locator(".shop-info-details")).toHaveClass(/open/);
});

test("empty cart shows a message", async ({ page }) => {
  await page.goto(`${url}/cart`);

  await expect(
    page.getByRole("heading", { name: "Your cart is empty" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Continue shopping" }).last(),
  ).toBeVisible();
});

test("login page shows the login form", async ({ page }) => {
  await page.goto(`${url}/login`);

  await expect(page.getByRole("heading", { name: "Log in" })).toBeVisible();
  await expect(page.getByPlaceholder("Enter your email")).toBeVisible();
  await expect(page.getByPlaceholder("Enter your password")).toBeVisible();
  await expect(page.getByRole("link", { name: "Sign up" })).toBeVisible();
});

test("registration page shows the registration form", async ({ page }) => {
  await page.goto(`${url}/register`);

  await expect(page.getByRole("heading", { name: "Sign up" })).toBeVisible();
  await expect(page.getByPlaceholder("Enter your name")).toBeVisible();
  await expect(page.getByPlaceholder("Enter your email")).toBeVisible();
  await expect(page.getByPlaceholder("Enter your password")).toBeVisible();
});

test("checkout without products shows an empty order", async ({ page }) => {
  await page.goto(`${url}/checkout`);

  await expect(page.getByRole("heading", { name: "Checkout" })).toBeVisible();
  await expect(page.getByText("Your cart is empty")).toBeVisible();
});

test("product page without product shows an error", async ({ page }) => {
  await page.goto(`${url}/product`);

  await expect(page.getByText("Product not found.")).toBeVisible();
});

test("order confirmation needs a confirmed order", async ({ page }) => {
  await page.goto(`${url}/order-confirmation`);

  await expect(
    page.getByRole("heading", { name: "No confirmed order found" }),
  ).toBeVisible();
});

test("admin page redirects a logged out user", async ({ page }) => {
  await page.goto(`${url}/admin`);

  await expect(page).toHaveURL(`${url}/login`);
});

test("profile asks a logged out user to log in", async ({ page }) => {
  await page.goto(`${url}/profile`);

  await expect(page.getByText("You are not logged in.")).toBeVisible();
});
