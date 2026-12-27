import { expect, test } from "@playwright/test";
import { gzipSync } from "node:zlib";
import { readFileSync } from "node:fs";

test("modern homepage script budget", async ({ page }) => {
  await page.goto("/");
  const urls = await page
    .locator("script[src]:not([nomodule])")
    .evaluateAll((elements) =>
      elements.map((element) => new URL((element as HTMLScriptElement).src).pathname),
    );
  expect(urls.length).toBeGreaterThan(0);
  const bytes = urls.reduce((sum, url) => {
    expect(url).toMatch(/^\/_next\/static\/chunks\/[\w.-]+\.js$/);
    return sum + gzipSync(readFileSync(url.replace("/_next/", ".next/"))).byteLength;
  }, 0);
  console.log("Initial modern JavaScript, gzip bytes", bytes);
  expect(bytes).toBeLessThanOrEqual(170 * 1024);
});

test("mobile cold load and drawing sample", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Uses Chromium performance tools.");
  await page.setViewportSize({ width: 390, height: 844 });
  const devtools = await page.context().newCDPSession(page);
  await devtools.send("Network.enable");
  await devtools.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: 200000,
    uploadThroughput: 93750,
  });
  await devtools.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.addInitScript(() => {
    const sample = { lcp: 0, layoutShift: 0, draws: 0 };
    Object.assign(window, { sample });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) sample.lcp = e.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries())
        sample.layoutShift += (e as PerformanceEntry & { value: number }).value;
    }).observe({ type: "layout-shift", buffered: true });
    const proto = CanvasRenderingContext2D.prototype;
    const draw = proto.drawImage;
    proto.drawImage = new Proxy(draw, {
      apply(fn, self, args) {
        sample.draws++;
        return Reflect.apply(fn, self, args);
      },
    });
  });
  await page.goto("/");
  await expect(page.locator(".pause")).toBeVisible({ timeout: 15000 });
  const metrics = await page.evaluate(async () => {
    const sample = (window as unknown as { sample: { lcp: number; layoutShift: number; draws: number } })
      .sample;
    const start = performance.now(),
      initial = sample.draws;
    await new Promise((resolve) => setTimeout(resolve, 1600));
    return { ...sample, fps: Math.round(((sample.draws - initial) * 1000) / (performance.now() - start)) };
  });
  console.log("Synthetic mobile load, 4x CPU slowdown and 1.6 Mbps", metrics);
  expect(metrics.layoutShift).toBeLessThanOrEqual(0.1);
  expect(metrics.draws).toBeGreaterThan(0);
  await page.locator("#experience").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const stopped = await page.evaluate(async () => {
    const sample = (window as unknown as { sample: { draws: number } }).sample;
    const count = sample.draws;
    await new Promise((resolve) => setTimeout(resolve, 200));
    return count === sample.draws;
  });
  expect(stopped).toBe(true);
});
