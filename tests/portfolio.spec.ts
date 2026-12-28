import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const routes = ["/", "/projects", "/projects/agentlens", "/projects/chronicle", "/projects/college-sphere"];
for (const route of routes) {
  test("responsive layout and accessibility " + route, async ({ page }) => {
    const errors: string[] = [];
    const external: string[] = [];
    page.on("request", (request) => {
      if (/^https?:/.test(request.url()) && new URL(request.url()).hostname !== "127.0.0.1")
        external.push(new URL(request.url()).hostname);
    });
    page.on("pageerror", (error) => errors.push(error.message));
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.title()).toContain("Siva Surya P");
    if (route === "/") await page.getByRole("dialog", { name: "Portfolio introduction" }).waitFor({ state: "detached" });
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.body.scrollWidth - innerWidth),
        String(width),
      ).toBeLessThanOrEqual(0);
    }
    for (const width of [1280, 390]) {
      await page.setViewportSize({ width, height: 900 });
      const audit = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(audit.violations.map((v) => [v.id, v.nodes.map((n) => n.target.join(" "))])).toEqual([]);
    }
    expect(errors).toEqual([]);
    expect(external).toEqual([]);
  });
}

test("navigation, project filters and keyboard walkthrough", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Explore projects").click();
  await expect(page).toHaveURL(/#projects$/);
  await page.getByText("All projects").click();
  await expect(page.locator(".archive-item")).toHaveCount(10);
  await page.getByRole("button", { name: "Full-stack" }).click();
  await expect(page.locator(".archive-item")).toHaveCount(2);
  await page.getByRole("button", { name: "All", exact: true }).click();
  const search = page.getByRole("searchbox");
  await search.fill("pgvector");
  await expect(page.locator(".archive-item")).toHaveCount(1);
  await search.fill("no results please");
  await page.getByText("Clear filters").click();
  await expect(page.locator(".archive-item")).toHaveCount(10);
  await page.getByRole("link", { name: "Case study for AgentLens" }).click();
  const step = page.locator(".flow summary").nth(1);
  await step.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".flow details").nth(1).locator("p")).toBeVisible();
  await page.getByText("Next project", { exact: false }).click();
  await expect(page.locator("h1")).toHaveText("Chronicle");
  await page.getByRole("link", { name: "Skills" }).click();
  await expect(page).toHaveURL(/\/#skills$/);
  await expect(page.locator("#skills")).toBeInViewport();
});

test("mobile menu and résumé keyboard dismissal", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const menu = page.locator(".mobile-nav summary");
  await menu.click();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole("link", { name: "Experience" }).click();
  await expect(page.locator("#experience")).toBeInViewport();
  await expect(page.locator(".mobile-nav nav")).toBeHidden();
  const resume = page.locator(".resume summary");
  await resume.click();
  await page.keyboard.press("Escape");
  await expect(page.locator(".resume a").first()).toBeHidden();
});

test("both public PDFs download and originals are inaccessible", async ({ page, request }) => {
  await page.goto("/");
  for (const [role, filename] of [
    ["AI Engineer", "Sivasurya-AI_Engineer-Public.pdf"],
    ["Full-Stack Developer", "Sivasurya-FullStack-Public.pdf"],
  ]) {
    await page.locator(".resume summary").click();
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("link", { name: role + " PDF" }).click(),
    ]);
    expect(await download.failure()).toBeNull();
    expect(download.suggestedFilename()).toBe(filename);
    const response = await request.get("/downloads/" + filename);
    expect(response.status()).toBe(200);
    const pdf = await response.body();
    expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
    expect(readFileSync(await download.path()).equals(pdf)).toBe(true);
    execFileSync(process.platform === "win32" ? "python" : "python3", ["-B", "tests/check_resume.py"], {
      input: pdf,
    });
  }
  for (const asset of [
    "/data.ts",
    "/resumes/Sivasurya-AI_Engineer.pdf",
    "/resumes/Sivasurya-FullStack.pdf",
    "/projects/invalid",
  ]) {
    expect((await request.get(asset)).status()).toBe(404);
  }
});

test("animation, user pause, and reduced motion", async ({ page }) => {
  await page.goto("/");
  const pause = page.getByRole("button", { name: "Pause neural animation" });
  await expect(pause).toBeVisible();
  await page.locator("canvas").hover();
  await pause.click();
  const frame = () => page.locator("canvas").evaluate((node: HTMLCanvasElement) => node.toDataURL());
  const still = await frame();
  await page.waitForTimeout(180);
  expect((await frame()) === still).toBe(true);
  await page.getByRole("button", { name: "Play neural animation" }).click();
  await expect.poll(async () => (await frame()) !== still).toBe(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(pause).toBeHidden();
  await expect(page.locator("canvas")).toHaveCSS("background-image", /network.webp/);
});

test("failure of canvas leaves the hero and projects intact", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", { value: () => null });
  });
  await page.goto("/");
  await expect(page.locator("canvas")).toHaveCSS("background-image", /network.webp/);
  await expect(page.getByText("Explore projects")).toBeVisible();
  await expect(page.locator(".project")).toHaveCount(3);
});

test("core navigation and architecture with JavaScript disabled", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/");
  await page.locator(".resume summary").click();
  await expect(page.locator(".resume a").last()).toBeVisible();
  await page.locator(".project").first().click();
  await page.locator(".flow summary").last().click();
  await expect(page.locator(".flow p").last()).toBeVisible();
  await page.goto("/projects");
  await expect(page.locator(".archive-item")).toHaveCount(10);
  await page.close();
});

test("archive actions, responsive grid and browser history", async ({ page }) => {
  await page.goto("/projects");
  const cards = page.locator(".archive-item");
  await expect(cards).toHaveCount(10);
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await cards.evaluateAll((items) =>
      items.map((el) => {
        const actions = Array.from(el.querySelectorAll("a"));
        return {
          y: el.getBoundingClientRect().y,
          svg: !!el.querySelector(".preview svg"),
          links: actions.every(
            (link) =>
              link.getBoundingClientRect().height >= 44 &&
              (link.href.startsWith(location.origin + "/projects/") || link.protocol === "https:"),
          ),
        };
      }),
    );
    expect(layout[0].y === layout[1].y).toBe(width >= 768);
    expect(layout.every((item) => item.svg && item.links)).toBe(true);
  }
  await page.getByRole("button", { name: "AI systems" }).click();
  await page.getByRole("searchbox").fill("ChromaDB Chronicle");
  await expect(cards).toHaveCount(1);
  await page.getByRole("link", { name: "Case study for Chronicle" }).click();
  await expect(page.locator("h1")).toHaveText("Chronicle");
  await page.goBack();
  await expect(page.getByRole("searchbox")).toHaveValue("ChromaDB Chronicle");
  await expect(cards).toHaveCount(1);
  await expect(page.getByRole("button", { name: "AI systems" })).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveURL(/\/projects$/);
});

test("keyboard comparison, local contact and active section", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/projects/college-sphere");
  const expand = page.getByRole("button", { name: "Expand all" });
  await expand.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".flow details[open]")).toHaveCount(4);
  await expect(page.locator(".flow .step-result").last()).toBeVisible();
  await page.keyboard.press("Space");
  await expect(page.locator(".flow details[open]")).toHaveCount(0);
  await page.getByRole("link", { name: "Let’s talk" }).click();
  await expect(page).toHaveURL(/college-sphere#contact$/);
  await expect(page.locator("#contact")).toBeInViewport();
  await page.locator(".mobile-nav summary").click();
  await page.getByRole("link", { name: "About", exact: true }).click();
  await expect(page.locator("#about")).toBeInViewport();
  const button = page.locator(".mobile-nav summary");
  await expect(button).toBeInViewport();
  // A locator click can scroll the sticky header's original position into view.
  // Click its on-screen position instead, keeping the target section in place.
  const box = await button.boundingBox();
  if (!box) throw Error("Missing mobile navigation");
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect
    .poll(() => page.locator("#about").evaluate((el) => el.getBoundingClientRect().top))
    .toBeLessThan(145);
  await expect(page.getByRole("link", { name: "About", exact: true })).toHaveAttribute(
    "aria-current",
    "location",
  );
});

test("a paused network stays paused when the viewport changes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Pause neural animation" }).click();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect
    .poll(() => page.locator("canvas").evaluate((canvas) => (canvas as HTMLCanvasElement).width))
    .toBeLessThan(720);
  await expect(page.getByRole("button", { name: "Play neural animation" })).toBeVisible();
});
