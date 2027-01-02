"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg"
};

function startServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      let pathname;
      try {
        pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
      } catch {
        res.writeHead(400).end("Bad request");
        return;
      }
      const relative = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
      const filename = path.resolve(root, relative);
      if (filename !== root && !filename.startsWith(root + path.sep)) {
        res.writeHead(403).end("Forbidden");
        return;
      }
      fs.readFile(filename, (error, buffer) => {
        if (error) {
          res.writeHead(error.code === "ENOENT" ? 404 : 500).end("Not found");
          return;
        }
        res.writeHead(200, {
          "Content-Type": mime[path.extname(filename).toLowerCase()] || "application/octet-stream",
          "Cache-Control": "no-store"
        });
        res.end(buffer);
      });
    });
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

async function assertNoHorizontalOverflow(page, width) {
  const metrics = await page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth
  }));
  assert.ok(
    metrics.document <= metrics.viewport + 1,
    "Horizontal document overflow at " + width + "px: " + JSON.stringify(metrics)
  );
}

async function selectCategory(page, categoryId) {
  const category = page.locator('[data-ip-category="' + categoryId + '"]');
  // A fixed bottom navigation bar is outside the document's scroll viewport.
  // Center the target before tapping so the test does not click through the bar.
  await category.evaluate(node => node.scrollIntoView({
    block: "center",
    inline: "nearest",
    behavior: "instant"
  }));
  const hitTest = await category.evaluate(node => {
    const rect = node.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const hit = document.elementFromPoint(x, y);
    const chain = [];
    for (let item = hit; item && chain.length < 5; item = item.parentElement) {
      const style = getComputedStyle(item);
      chain.push({
        tag: item.tagName,
        id: item.id || null,
        className: typeof item.className === "string" ? item.className : null,
        pointerEvents: style.pointerEvents,
        position: style.position,
        zIndex: style.zIndex
      });
    }
    return {
      x,
      y,
      rect: { top: rect.top, right: rect.right, bottom: rect.bottom, left: rect.left },
      centerInViewport: x >= 0 && x < window.innerWidth && y >= 0 && y < window.innerHeight,
      targetReceivesTap: hit === node || node.contains(hit),
      interceptedBy: hit?.closest(".ip-bottom-nav")?.getAttribute("data-ip-bottom") || null,
      hitChain: chain
    };
  });
  if (!hitTest.centerInViewport || !hitTest.targetReceivesTap) {
    fs.mkdirSync(path.join(root, "test-results"), { recursive: true });
    await page.screenshot({
      path: path.join(root, "test-results", "tap-obscured-" + page.viewportSize().width + "px.png"),
      fullPage: true
    });
  }
  assert.ok(
    hitTest.centerInViewport && hitTest.targetReceivesTap,
    "Category " + categoryId + " is obscured at the tap point: " + JSON.stringify(hitTest)
  );
  await category.click();
  const dialog = page.locator("#ipCategoryDialog");
  if (await dialog.isVisible()) {
    await dialog.locator("[data-ip-subcategory]").first().click();
  }
  await page.waitForFunction(() => {
    const select = document.querySelector("#professionalCategory");
    const results = document.querySelectorAll("#professionalResults .pro-result-card");
    return select && select.value !== "all" && results.length > 0;
  }, null, { timeout: 8000 });
  const result = await page.locator("#professionalResults .pro-result-card").count();
  const selected = await page.locator("#professionalCategory").inputValue();
  assert.ok(result > 0, "Category " + categoryId + " returned no catalogue records");
  return { selected, resultCount: result };
}

(async () => {
  const server = await startServer();
  const address = server.address();
  const baseUrl = "http://127.0.0.1:" + address.port;
  const browser = await chromium.launch({ headless: true });
  const results = [];
  const pageErrors = [];
  try {
    for (const width of [320, 360, 390, 430]) {
      const context = await browser.newContext({
        viewport: { width, height: 860 },
        deviceScaleFactor: 1,
        isMobile: true,
        hasTouch: true,
        reducedMotion: "reduce"
      });
      const page = await context.newPage();
      page.on("pageerror", error => pageErrors.push(width + "px: " + error.message));
      await page.goto(baseUrl, { waitUntil: "networkidle" });
      await page.locator(".ip-category-card").first().waitFor({ state: "visible" });
      const categoryCount = await page.locator(".ip-category-card").count();
      assert.equal(categoryCount, 12, "Expected 12 home categories at " + width + "px");
      await assertNoHorizontalOverflow(page, width);

      if (width === 360) {
        const ids = await page.locator(".ip-category-card").evaluateAll(nodes => nodes.map(node => node.dataset.ipCategory));
        for (const id of ids) {
          const selected = await selectCategory(page, id);
          results.push({ width, category: id, ...selected });
          await assertNoHorizontalOverflow(page, width);
          if (id === "actuation-valves") {
            await page.locator("#professionalResults .pro-result-card").first().click();
            await page.locator("#recordDialog[open]").waitFor({ state: "visible" });
            await page.locator("#recordDialogContent .tech-dossier").waitFor({ state: "visible" });
            const dossierTitle = await page.locator("#recordDialogTitle").innerText();
            assert.ok(dossierTitle.trim().length > 0, "Device dossier must have a title");
            fs.mkdirSync(path.join(root, "test-results"), { recursive: true });
            await page.screenshot({ path: path.join(root, "test-results", "home-" + width + "px.png"), fullPage: true });
            await page.screenshot({ path: path.join(root, "test-results", "dossier-" + width + "px.png") });
            await page.locator("#recordDialogClose").click();
          }
          await page.locator('[data-ip-bottom="home"]').click();
        }

        await page.locator("#ipSettingsButton").click();
        await page.locator("#ipSettingTheme").waitFor({ state: "visible" });
        await page.locator("#ipSettingTheme").selectOption("light");
        await page.reload({ waitUntil: "networkidle" });
        const theme = await page.locator("html").getAttribute("data-ip-theme");
        assert.equal(theme, "light", "Theme preference should persist after reload");
        await assertNoHorizontalOverflow(page, width);
      } else {
        await selectCategory(page, "actuation-valves");
        await assertNoHorizontalOverflow(page, width);
      }
      await context.close();
    }
    assert.deepEqual(pageErrors, [], "Uncaught browser errors: " + pageErrors.join("; "));
    console.log(JSON.stringify({
      status: "PASS",
      viewports: [320, 360, 390, 430],
      categoryCards: 12,
      categoryInteractionsAt360: results,
      checks: ["responsive width", "no horizontal document overflow", "all 12 category filters", "actuator/valve dossier opening", "settings persistence", "uncaught page errors"]
    }, null, 2));
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
