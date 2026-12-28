import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { profile } from "../src/content/profile";

const intro = 'dialog[aria-label="Portfolio introduction"]';

test("first visit plays through once and releases the hero", async ({ page, browserName }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (/hydrat|didn.t match/i.test(msg.text())) errors.push(msg.text());
  });
  const response = await page.goto("/", { waitUntil: "domcontentloaded" });
  expect(await response!.text()).toContain('id="home"');
  const overlay = page.locator(intro);
  await expect(overlay).toBeVisible();
  await expect(overlay.locator("button")).toHaveCount(0);
  await expect(overlay.locator("strong")).toHaveText(profile.name);
  await expect(overlay.locator("span")).toHaveText(profile.role);
  expect(await overlay.evaluate((el) => el.matches(":modal"))).toBe(true);
  expect(await overlay.evaluate((el) => getComputedStyle(el).animationDuration)).toBe("3.8s");
  await page.locator(".quick").evaluate((el) => (el as HTMLElement).focus());
  await expect(overlay).toBeFocused();
  await expect(overlay).toHaveCount(0, { timeout: 5500 });
  if (browserName !== "webkit") {
    // Windows WebKit skips anchors during sequential keyboard navigation.
    await page.keyboard.press("Tab");
    await expect(page.locator(".skip")).toBeFocused();
  }
  await page.getByRole("button", { name: "Pause neural animation" }).click();
  await expect(page.getByRole("button", { name: "Play neural animation" })).toBeVisible();
  await page.reload();
  await expect(overlay).toHaveCount(0);
  await page.getByText("All projects", { exact: true }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await page.getByRole("link", { name: "Siva Surya", exact: true }).click();
  await expect(page.locator("#home")).toBeVisible();
  await expect(overlay).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("skip by keyboard and replay in a fresh tab session", async ({ page, context }) => {
  await page.goto("/");
  await expect(page.locator(intro)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator(intro)).toHaveCount(0, { timeout: 800 });
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const other = await context.newPage();
  await other.goto("/");
  await expect(other.locator(intro)).toBeVisible();
  await other.keyboard.press("Tab");
  await expect(other.locator(intro)).toHaveCount(0, { timeout: 800 });
  await expect(other.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await other.close();
});

test("touch skip and small landscape screens", async ({ browser, baseURL }) => {
  const mobile = await browser.newPage({ baseURL, hasTouch: true, viewport: { width: 320, height: 568 } });
  await mobile.goto("/");
  const overlay = mobile.locator(intro);
  await expect(overlay).toBeInViewport({ ratio: 1 });
  await mobile.setViewportSize({ width: 568, height: 320 });
  await expect(overlay).toBeInViewport({ ratio: 1 });
  await overlay.tap();
  await expect(mobile.locator(intro)).toHaveCount(0, { timeout: 800 });
  await mobile.getByRole("button", { name: "Search portfolio" }).tap();
  await expect(mobile.getByRole("combobox")).toBeVisible();
  await mobile.close();
});

test("motion preferences, deep links and storage failures bypass the intro", async ({ page, context }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(intro)).toHaveCount(0);
  await expect(page.locator("#home")).toBeVisible();
  const deep = await context.newPage();
  await deep.goto("/#skills");
  await expect(deep.locator(intro)).toHaveCount(0);
  await expect(deep.locator("#skills")).toBeInViewport();
  const blocked = await context.newPage();
  await blocked.addInitScript(() =>
    Object.defineProperty(window, "sessionStorage", {
      get() {
        throw new Error("Storage unavailable");
      },
    }),
  );
  await blocked.goto("/");
  await expect(blocked.locator(intro)).toHaveCount(0);
  await expect(blocked.locator("#home")).toBeVisible();
  const unsupported = await context.newPage();
  await unsupported.addInitScript(() => {
    HTMLDialogElement.prototype.showModal = () => {
      throw new Error("Unavailable");
    };
  });
  await unsupported.goto("/");
  await expect(unsupported.locator(intro)).toHaveCount(0);
  await expect(unsupported.locator("#home")).toBeVisible();
});

test("switching to reduced motion dismisses an active intro", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(intro)).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(intro)).toHaveCount(0, { timeout: 1000 });
  await expect(page.locator(".hero h1")).toBeVisible();
});

test("the safety timeout removes a stalled dialog and Escape dismisses immediately", async ({
  page,
  context,
}) => {
  await page.goto("/");
  await page.locator(intro).evaluate((d) => d.getAnimations().forEach((a) => a.pause()));
  const audit = await new AxeBuilder({ page })
    .include(intro)
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(audit.violations.map((v) => v.id)).toEqual([]);
  await expect(page.locator(intro)).toHaveCount(0, { timeout: 5500 });
  await expect(page.locator("#home")).toBeVisible();
  const other = await context.newPage();
  await other.goto("/");
  await expect(other.locator(intro)).toBeVisible();
  await other.keyboard.press("Escape");
  await expect(other.locator(intro)).toHaveCount(0, { timeout: 800 });
});
