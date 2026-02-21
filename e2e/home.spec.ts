import { expect, test } from "@playwright/test";

test("renders home page in English and supports searching", async ({ page }) => {
  await page.goto("/?lang=en");

  await expect(
    page.getByRole("heading", { name: "Trending companies" })
  ).toBeVisible();
  await expect(page.getByText("5 companies")).toBeVisible();
  await expect(page.getByRole("link", { name: "Reset" })).toHaveCount(0);
  await expect(page.locator(".company-panel__search-reset--inactive")).toContainText("Reset");

  const searchInput = page.getByPlaceholder("Search by company name or ticker");
  await searchInput.fill("okea");
  await page.getByRole("button", { name: "Search" }).click();

  await expect(page.getByText("1 company")).toBeVisible();
  await expect(
    page.locator(".company-list-item__title", { hasText: "OKEA" }).first()
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Reset" })).toBeVisible();

  await page.getByRole("link", { name: "Reset" }).click();
  await expect(page.getByText("5 companies")).toBeVisible();
});

test("switches locale to Swedish through language menu", async ({ page }) => {
  await page.goto("/?lang=en");

  const trigger = page.getByRole("button", { name: "Language: EN" });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");

  await trigger.click({ force: true });
  await expect(page.locator(".company-panel__language-menu")).toBeVisible();
  await expect(page.getByRole("link", { name: "English" })).toHaveAttribute(
    "aria-current",
    "page"
  );

  await Promise.all([
    page.waitForURL("**/?lang=sv"),
    page.getByRole("link", { name: "Svenska" }).click(),
  ]);

  await expect(page.getByRole("heading", { name: "Trendande bolag" })).toBeVisible();
  await expect(page.getByText("5 bolag")).toBeVisible();
  await expect(page.getByPlaceholder("Sök på bolagsnamn eller ticker")).toBeVisible();
});

test("preserves search query when switching locale from language menu", async ({
  page,
}) => {
  await page.goto("/?lang=en&search=okea");

  await expect(page.getByText("1 company")).toBeVisible();

  const trigger = page.getByRole("button", { name: "Language: EN" });
  await trigger.click();
  await expect(page.locator(".company-panel__language-menu")).toBeVisible();

  await Promise.all([
    page.waitForURL("**/?lang=sv&search=okea"),
    page.getByRole("link", { name: "Svenska" }).click(),
  ]);

  await expect(page.getByRole("heading", { name: "Trendande bolag" })).toBeVisible();
  await expect(page.getByText("1 bolag")).toBeVisible();
});

test("language menu closes on Escape and outside click", async ({ page }) => {
  await page.goto("/?lang=en");

  const trigger = page.getByRole("button", { name: "Language: EN" });
  await trigger.focus();
  await page.keyboard.press("Enter");

  await expect(page.locator(".company-panel__language-menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".company-panel__language-menu")).toHaveCount(0);

  await trigger.click();
  await expect(page.locator(".company-panel__language-menu")).toBeVisible();
  await page.getByRole("heading", { name: "Trending companies" }).click();
  await expect(page.locator(".company-panel__language-menu")).toHaveCount(0);
});

test("ignores invalid locale query and keeps cookie locale", async ({
  page,
  context,
  baseURL,
}) => {
  const cookieUrl = baseURL ?? "http://127.0.0.1:4173";

  await context.addCookies([
    {
      name: "lang",
      value: "sv",
      url: cookieUrl,
    },
  ]);

  await page.goto("/?lang=invalid");

  await expect(page.locator("html")).toHaveAttribute("lang", "sv");
  await expect(page.getByRole("heading", { name: "Trendande bolag" })).toBeVisible();
});

test("shows empty state for zero-result searches", async ({ page }) => {
  await page.goto("/?lang=en");

  const searchInput = page.getByPlaceholder("Search by company name or ticker");
  await searchInput.fill("no-such-company-xyz");
  await page.getByRole("button", { name: "Search" }).click();

  await expect(page.getByText("0 companies")).toBeVisible();
  await expect(page.getByText("No companies matched your search.")).toBeVisible();
});

test("renders error fallback for controlled failures", async ({ page }) => {
  await page.goto("/errorboundarytest?lang=en");
  const errorAlert = page.locator(".company-list__empty[role='alert']");

  await expect(errorAlert).toContainText("Something went wrong while loading companies.");
  await expect(page.getByRole("button", { name: "Try again" })).toBeVisible();
});

test("renders localized error fallback for Swedish locale", async ({ page }) => {
  await page.goto("/errorboundarytest?lang=sv");
  const errorAlert = page.locator(".company-list__empty[role='alert']");

  await expect(errorAlert).toContainText("Något gick fel när bolagen laddades.");
  await expect(page.getByRole("button", { name: "Försök igen" })).toBeVisible();
});

test("treats whitespace-only search as empty state", async ({ page }) => {
  await page.goto("/?lang=en&search=%20%20%20");

  await expect(page.getByText("5 companies")).toBeVisible();
  await expect(page.getByRole("link", { name: "Reset" })).toHaveCount(0);
  await expect(page.locator(".company-panel__search-reset--inactive")).toContainText("Reset");
});

test.describe("language fallback without javascript", () => {
  test.use({ javaScriptEnabled: false });

  test("shows locale links when javascript is disabled", async ({ page }) => {
    const response = await page.goto("/?lang=en");
    expect(response).not.toBeNull();

    const html = await response!.text();
    expect(html).toContain("<noscript>");
    expect(html).toContain("English");
    expect(html).toContain("Svenska");
    expect(html).toContain("/?lang=sv");
  });
});
