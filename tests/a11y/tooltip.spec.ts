import { test, expect, type Locator, type Page } from "@playwright/test";

// Chrome adds interestfor's implicit description itself, so read it from the browser's tree.
async function chromeDescription(page: Page, name: string) {
  const cdp = await page.context().newCDPSession(page);
  const { nodes } = await cdp.send("Accessibility.getFullAXTree");
  const node = nodes.find((n) => n.name?.value === name && !n.ignored);
  return node?.description?.value ?? "";
}

const isOpen = (popover: Locator) =>
  popover.evaluate((el) => el.matches(":popover-open"));

test.describe("plain text tooltip", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/examples/tooltip/plain.html");
  });

  test("shows on hover and focus, and hides on Escape", async ({ page }) => {
    const tooltip = page.locator("#tooltip-updated-at");

    await page.getByRole("link", { name: "2 hours ago" }).hover();
    await expect(tooltip).toBeVisible();

    await page.mouse.move(0, 0);
    await expect(tooltip).toBeHidden();

    await page.getByRole("link", { name: "2 hours ago" }).focus();
    await expect(tooltip).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(tooltip).toBeHidden();
  });

  test("describes a trigger when it adds information", async ({ page }) => {
    expect(await chromeDescription(page, "2 hours ago")).toBe(
      "Friday, December 4, 2026 at 2:45 PM",
    );
  });

  test("doesn't repeat a trigger's label as its description", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "Edit" }).focus();
    await expect(page.locator("#tooltip-edit")).toBeVisible();

    expect(await chromeDescription(page, "Edit")).toBe("");
  });

  test("uses the shared interest delay", async ({ page }) => {
    const delay = await page
      .getByRole("button", { name: "Edit" })
      .evaluate((el) =>
        getComputedStyle(el).getPropertyValue("interest-delay-start"),
      );

    expect(delay).toBe("0.2s");
  });
});

test.describe("tooltip positions", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/examples/tooltip/plain.html");
  });

  test("shows a right tooltip beside its trigger", async ({ page }) => {
    const trigger = page.getByRole("link", { name: "Home" });
    await trigger.hover();
    await expect(page.locator("#tooltip-home")).toBeVisible();

    const triggerBox = (await trigger.boundingBox())!;
    const tooltipBox = (await page.locator("#tooltip-home").boundingBox())!;
    expect(tooltipBox.x).toBeGreaterThanOrEqual(
      triggerBox.x + triggerBox.width,
    );
  });

  test("shows a left tooltip beside its trigger", async ({ page }) => {
    const trigger = page.getByRole("button", { name: "Help" });
    await trigger.hover();
    await expect(page.locator("#tooltip-help")).toBeVisible();

    const triggerBox = (await trigger.boundingBox())!;
    const tooltipBox = (await page.locator("#tooltip-help").boundingBox())!;
    expect(tooltipBox.x + tooltipBox.width).toBeLessThanOrEqual(triggerBox.x);
  });
});

test.describe("toggletip", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/examples/tooltip/toggletip.html");
  });

  test("opens on click and stays open when the pointer leaves", async ({
    page,
  }) => {
    const toggletip = page.locator("#toggletip-utilization");

    await page.getByRole("button", { name: "About utilization" }).click();
    await page.mouse.move(0, 300);
    await page.waitForTimeout(500);
    await expect(toggletip).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(toggletip).toBeHidden();
  });

  test("opens from the keyboard", async ({ page }) => {
    const button = page.getByRole("button", { name: "About utilization" });
    await button.focus();
    await page.keyboard.press("Enter");

    await expect(page.locator("#toggletip-utilization")).toBeVisible();
    await expect(button).toBeFocused();
  });
});

test.describe("interactive tooltip", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/examples/tooltip/interactive.html");
  });

  test("lets keyboard users tab into a one-off tooltip", async ({ page }) => {
    await page.locator('a[href="#profile"]').focus();
    await expect(page.locator("#tooltip-profile")).toBeVisible();

    await page.keyboard.press("Tab");
    await expect(
      page
        .locator("#tooltip-profile")
        .getByRole("link", { name: "ada@example.com" }),
    ).toBeFocused();
  });

  test("keeps repeated tooltips out of the tab order", async ({ page }) => {
    await page.locator('a[href="#ada"]').focus();
    await expect(page.locator("#tooltip-ada")).toBeVisible();

    await page.keyboard.press("Tab");
    await expect(page.locator('a[href="#grace"]')).toBeFocused();
  });

  test("enters a repeated tooltip with the up arrow and leaves with Escape", async ({
    page,
  }) => {
    const trigger = page.locator('a[href="#ada"]');
    const tooltip = page.locator("#tooltip-ada");

    await trigger.focus();
    await expect(tooltip).toBeVisible();

    await page.keyboard.press("ArrowUp");
    await expect(tooltip).toBeFocused();

    await page.keyboard.press("Tab");
    await expect(
      tooltip.getByRole("link", { name: "ada@example.com" }),
    ).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    expect(await isOpen(tooltip)).toBe(false);
  });
});
