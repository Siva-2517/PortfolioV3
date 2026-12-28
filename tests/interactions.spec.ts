import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("command search supports skills, navigation, dismissal and direct links", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Search portfolio" });
  await expect(trigger).toBeEnabled();
  await trigger.focus();
  await page.keyboard.press("Control+k");
  const input = page.getByRole("combobox");
  await expect(input).toBeFocused();
  await input.fill("pgvector");
  await expect(page.getByRole("option")).toHaveText(/AgentLens/);
  await input.fill("missing-skill-xyz");
  await expect(page.getByRole("status")).toContainText("No matches");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.click();
  await input.fill("resume");
  await expect(page.getByRole("option")).toHaveCount(2);
  await page.keyboard.press("ArrowDown");
  await expect(input).toHaveAttribute("aria-activedescendant", "option-1");
  const audit = await new AxeBuilder({ page })
    .include(".palette")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(audit.violations.map((v) => v.id)).toEqual([]);
  await input.fill("LangGraph Chronicle");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/projects\/chronicle$/);
  await expect(trigger).toBeEnabled();
  await page.keyboard.press("Meta+k");
  await expect(input).toBeFocused();
  await input.fill("SnapLink");
  await page.keyboard.press("Enter");
  await expect(page.locator("#snaplink")).toBeInViewport();
  await expect(trigger).toBeEnabled();
  await page.getByRole("searchbox").fill("SnapLink");
  await page.keyboard.press("Control+k");
  await input.fill("parking lot");
  await page.keyboard.press("Enter");
  await expect(page.locator("#parking-system")).toBeInViewport();
});

test("responsive technology links and interactive orbit", async ({ page }) => {
  await page.goto("/#skills");
  const toggle = page.getByRole("button", { name: "Pause skill orbit" });
  await toggle.click();
  await expect(page.getByRole("button", { name: "Play skill orbit" })).toBeVisible();
  await page.getByRole("button", { name: "Show projects using Redis" }).click();
  await expect(page.locator(".related a")).toHaveText(["AgentLens", "SnapLink"]);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator(".orbit-view")).toBeHidden();
  await page.getByRole("button", { name: "LangGraph", exact: true }).click();
  await expect(page.locator(".related a")).toHaveCount(3);
  await page.locator(".related").getByText("Chronicle").click();
  await expect(page.locator("h1")).toHaveText("Chronicle");
});

test("both preview controls open only public PDFs and return focus", async ({ page, request }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/");
  const home = await request.get("/");
  expect(home.headers()["x-frame-options"]).toBe("DENY");
  expect(home.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
  for (const [role, file] of [
    ["AI Engineer", "Sivasurya-AI_Engineer-Public.pdf"],
    ["Full-Stack Developer", "Sivasurya-FullStack-Public.pdf"],
  ]) {
    const menu = page.locator(".resume summary");
    await menu.click();
    const trigger = page.getByRole("link", { name: "Preview " + role + " résumé" });
    await expect(trigger).toBeInViewport();
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Résumé preview" });
    await expect(dialog).toBeVisible();
    const url = "/downloads/" + file;
    const pdf = await request.get(url);
    expect(pdf.status()).toBe(200);
    expect(pdf.headers()["content-type"]).toContain("application/pdf");
    expect(pdf.headers()["x-frame-options"]).toBe("SAMEORIGIN");
    expect(pdf.headers()["content-security-policy"]).toContain("frame-ancestors 'self'");
    await expect(dialog.locator("iframe")).toHaveAttribute("src", url + "#view=FitH");
    await expect(dialog.getByText("Open in new tab")).toHaveAttribute("href", url);
    await expect(dialog.getByText("Download PDF")).toHaveAttribute("href", url);
    await dialog.getByRole("button", { name: "Close preview" }).focus();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await expect(page.locator("iframe")).toHaveCount(0);
  }
});

test("interactive data flow on all three case studies", async ({ page }) => {
  for (const slug of ["agentlens", "chronicle", "college-sphere"]) {
    await page.goto("/projects/" + slug);
    const nodes = page.locator(".map-nodes button");
    const steps = page.locator(".flow details");
    await expect(nodes).toHaveCount(await steps.count());
    await page.getByText("Next step", { exact: true }).click();
    await expect(nodes.nth(1)).toHaveAttribute("aria-pressed", "true");
    const firstResult = await steps.first().locator(".step-result span").first().textContent();
    await expect(page.locator(".map-detail dd").first()).toHaveText(firstResult!.replace("Output. ", ""));
    await nodes.last().focus();
    await page.keyboard.press("Enter");
    await expect(page.getByText("Next step", { exact: true })).toBeDisabled();
    await expect(page.locator(".map-detail h4")).toHaveText(await steps.last().locator("small").innerText());
  }
});

test("cursor respects text, idle, reduced motion and touch", async ({ page, browser }) => {
  await page.goto("/");
  await page.getByRole("dialog", { name: "Portfolio introduction" }).waitFor({ state: "detached" });
  const trail = page.locator(".pointer-light");
  await page.mouse.move(22, 350);
  await page.mouse.move(75, 410, { steps: 12 });
  await expect
    .poll(() => trail.evaluate((el) => el.getAttribute("style")?.includes("translate3d")))
    .toBeTruthy();
  await expect(trail).toHaveCSS("opacity", "0");
  await page.locator(".hero p.summary").hover();
  await expect(trail).toHaveCSS("opacity", "0");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.mouse.move(24, 320);
  await expect(trail).toHaveCSS("opacity", "0");
  await expect(page.locator(".orbit-toggle")).toBeHidden();
  const mobile = await browser.newPage({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    baseURL: "http://127.0.0.1:3141",
  });
  await mobile.goto("/");
  await mobile.getByRole("button", { name: "Search portfolio" }).tap();
  await expect(mobile.getByRole("combobox")).toBeVisible();
  await expect(mobile.locator(".pointer-light")).toHaveCSS("opacity", "0");
  await mobile.close();
});

test("extra breakpoints and footer link", async ({ page }) => {
  for (const path of [
    "/",
    "/projects",
    "/projects/agentlens",
    "/projects/chronicle",
    "/projects/college-sphere",
  ]) {
    await page.goto(path);
    for (const width of [430, 901, 1280]) {
      await page.setViewportSize({ width, height: 820 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    }
  }
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(10);
});
