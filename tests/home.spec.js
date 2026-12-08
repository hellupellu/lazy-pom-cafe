import { test, expect } from "@playwright/test";

const url = "http://localhost:5173";

test("home page opens correctly", async ({ page }) => {
  await page.goto(url);

  await expect(page).toHaveTitle("Lazy Pom Cafe");
  await expect(
    page.getByRole("heading", { name: "Welcome to Lazy Pom" }),
  ).toBeVisible();
});

test("home page has the main sections", async ({ page }) => {
  await page.goto(url);

  await expect(
    page.getByRole("heading", { name: "Daily Pawsome deals" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Our Menu" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Gallery", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Get in touch!" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Location" })).toBeVisible();
});

test("human and dog menus can be selected", async ({ page }) => {
  await page.goto(url);

  await expect(page.getByRole("button", { name: "Human" })).toHaveClass(
    /active/,
  );
  await page.getByRole("button", { name: "Dog" }).click();
  await expect(page.getByRole("button", { name: "Dog" })).toHaveClass(/active/);
  await page.getByRole("button", { name: "Human" }).click();
  await expect(page.getByRole("button", { name: "Human" })).toHaveClass(
    /active/,
  );
});

test("location link opens the location section", async ({ page }) => {
  await page.goto(url);

  await page.locator('.navbar-left a[href="/#location"]').click();

  await expect(page).toHaveURL(/#location$/);
  await expect(page.getByText("Leiritie 1")).toBeVisible();
  await expect(page.getByText("01600 Vantaa")).toBeVisible();
});

test("contact form can be filled without sending", async ({ page }) => {
  await page.goto(url);

  await page.getByPlaceholder("Your name").fill("Test Customer");
  await page.getByPlaceholder("Your email").fill("test@example.com");
  await page.getByPlaceholder("Your message...").fill("Test message");

  await expect(page.getByPlaceholder("Your name")).toHaveValue("Test Customer");
  await expect(page.getByPlaceholder("Your email")).toHaveValue(
    "test@example.com",
  );
  await expect(page.getByPlaceholder("Your message...")).toHaveValue(
    "Test message",
  );
});

test("mobile navigation shows Shop link", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);

  await page.locator(".navbar-menu-button").click();
  await expect(page.locator('.navbar-right a[href="/shop"]')).toBeVisible();
});
