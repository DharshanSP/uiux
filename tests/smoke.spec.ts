import { expect, test } from "@playwright/test";

test.describe("Navigation", () => {
  test("mobile menu animates open, locks scroll, and closes with Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const toggle = page.getByRole("button", { name: "Open menu" });
    await expect(toggle).toBeVisible();
    await expect(page.locator(".nav-mobile-wrap")).toBeHidden();

    await toggle.click();
    await expect(page.locator(".nav-mobile-wrap")).toHaveClass(/is-open/);
    await expect(
      page.getByRole("button", { name: "Close menu" }),
    ).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("body")).toHaveCSS("overflow", "hidden");

    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("button", { name: "Open menu" }),
    ).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator(".nav-mobile-wrap")).not.toHaveClass(/is-open/);
    await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  });
});

test.describe("Scrollbar", () => {
  test("custom scrollbar updates with keyboard and pointer interaction", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    const rail = page.getByRole("scrollbar", { name: "Page scroll position" });
    await expect(rail).toBeVisible();
    await expect(rail).toHaveAttribute("aria-valuenow", "0");

    await rail.focus();
    await page.keyboard.press("End");
    await expect
      .poll(async () => Number(await rail.getAttribute("aria-valuenow")))
      .toBeGreaterThan(95);

    await page.keyboard.press("Home");
    await expect
      .poll(async () => Number(await rail.getAttribute("aria-valuenow")))
      .toBeLessThan(5);

    const box = await rail.boundingBox();
    expect(box).not.toBeNull();
    if (!box) return;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height * 0.5);
    await expect
      .poll(async () => Number(await rail.getAttribute("aria-valuenow")))
      .toBeGreaterThan(35);
    await expect
      .poll(async () => Number(await rail.getAttribute("aria-valuenow")))
      .toBeLessThan(65);
  });
});

test.describe("Forms", () => {
  test("login validates fields and shows a loading state", async ({ page }) => {
    await page.goto("/login");

    const submit = page.getByRole("button", { name: "Login", exact: true });
    await submit.click();
    await expect(page.getByText("Email address is required.")).toBeVisible();
    await expect(page.getByText("Password is required.")).toBeVisible();

    await page.getByPlaceholder("you@example.com").fill("student@example.com");
    await page.getByPlaceholder("Enter your password").fill("secret123");
    await submit.click();

    await expect(
      page.getByRole("button", { name: /Signing in/i }),
    ).toBeDisabled();
    await expect(page.getByText(/UI preview mode/)).toBeVisible();
  });

  test("signup validates profile fields and advances to subscription", async ({
    page,
  }) => {
    await page.goto("/signin");

    await page.getByRole("button", { name: /Next Step/i }).click();
    await page.getByRole("button", { name: /Continue/i }).click();

    await expect(page.getByText("Enter your full name.")).toBeVisible();
    await expect(page.getByText("Enter a valid email address.")).toBeVisible();
    await expect(page.getByText("Enter your college name.")).toBeVisible();

    await page.getByPlaceholder("Enter your full name").fill("Test Student");
    await page.getByPlaceholder("you@example.com").fill("student@example.com");
    await page
      .getByPlaceholder("e.g. Pune Institute of Technology")
      .fill("Test College");
    await page.getByRole("button", { name: /Continue/i }).click();

    await expect(
      page.getByRole("button", { name: /Complete Setup/i }),
    ).toBeVisible();
    await expect(page.locator(".min-summary")).toContainText("Test Student");
  });
});
