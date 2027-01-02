"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const indexMarkup = fs.readFileSync(path.join(root, "index.html"), "utf8");
assert.equal(indexMarkup.includes("v1.8.0"), false, "Do not ship the stale pre-AIX footer version");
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

async function assertBottomNavigation(page, width) {
  const nav = page.locator(".ip-bottom-nav");
  await nav.waitFor({ state: "visible" });
  const layout = await nav.evaluate(node => {
    const rect = node.getBoundingClientRect();
    const style = getComputedStyle(node);
    return {
      position: style.position,
      top: style.top,
      height: rect.height,
      bottomGap: window.innerHeight - rect.bottom,
      columns: style.gridTemplateColumns.split(" ").length
    };
  });
  assert.equal(layout.position, "fixed", "Bottom navigation must stay fixed at " + width + "px");
  assert.ok(
    layout.height <= 96,
    "Bottom navigation must remain a compact horizontal bar at " + width + "px: " + JSON.stringify(layout)
  );
  assert.ok(
    Math.abs(layout.bottomGap) <= 2,
    "Bottom navigation must align with the viewport bottom at " + width + "px: " + JSON.stringify(layout)
  );
  assert.equal(layout.columns, 4, "Bottom navigation must retain four horizontal actions at " + width + "px");
  return layout;
}

async function selectCategory(page, categoryId) {
  await page.locator('[data-ip-category="' + categoryId + '"]').click();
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
      if (width === 360) {
        fs.mkdirSync(path.join(root, "test-results"), { recursive: true });
        await page.screenshot({ path: path.join(root, "test-results", "home-" + width + "px.png"), fullPage: true });
        assert.equal(await page.locator("html").getAttribute("dir"), "rtl", "Arabic home must use RTL");
        await page.locator("#langToggle").click();
        await page.waitForFunction(() => document.documentElement.dir === "ltr");
        await assertNoHorizontalOverflow(page, width);
        await page.locator("#langToggle").click();
        await page.waitForFunction(() => document.documentElement.dir === "rtl");
        await assertNoHorizontalOverflow(page, width);
      }
      const categoryCount = await page.locator(".ip-category-card").count();
      assert.equal(await page.locator(".ip-quick-actions button").count(), 6, "Home must expose six agreed quick actions");
      const photoAction = page.locator('[data-ip-action="photo"] span');
      assert.equal(await photoAction.getAttribute("data-ip-ar"), "قراءة لوحة البيانات بالصورة", "Photo action must describe its real nameplate lookup scope");
      assert.equal(await photoAction.getAttribute("data-ip-en"), "Photo-assisted nameplate lookup");
      assert.equal(await page.locator("header .brand .logo").innerText(), "AIX");
      assert.equal(await page.locator("header .brand b").count(), 0, "Avoid a duplicate AIX wordmark beside the compact logo");

      assert.equal(categoryCount, 12, "Expected 12 home categories at " + width + "px");
      await assertBottomNavigation(page, width);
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
            await page.locator("#recordDialogContent .ip-dossier-tabs").waitFor({ state: "visible" });
            await page.locator('[data-ip-dossier-panel="overview"]').waitFor({ state: "visible" });
            const dossierTitle = await page.locator("#recordDialogTitle").innerText();
            assert.ok(dossierTitle.trim().length > 0, "Device dossier must have a title");
            const dossierTabIds = await page.locator(".ip-dossier-tab").evaluateAll(nodes =>
              nodes.map(node => node.dataset.ipDossierTab)
            );
            assert.deepEqual(dossierTabIds, [
              "overview", "parts", "specs", "install", "wiring", "config",
              "calibration", "faults", "maintenance", "safety", "related", "manuals"
            ], "Device dossier must expose the 12 agreed sections");
            await page.locator('[data-ip-dossier-tab="calibration"]').click();
            const calibrationPane = page.locator('[data-ip-dossier-panel="calibration"]');
            await calibrationPane.waitFor({ state: "visible" });
            assert.match(await calibrationPane.innerText(), /لا توجد هنا خطوات معايرة|No model-specific calibration steps/);
            await page.locator('[data-ip-dossier-tab="wiring"]').click();
            const wiringPane = page.locator('[data-ip-dossier-panel="wiring"]');
            await wiringPane.waitFor({ state: "visible" });
            assert.match(await wiringPane.innerText(), /الرسم التوضيحي|illustration in this dossier/);
            await page.locator('[data-ip-dossier-tab="faults"]').click();
            await page.locator('[data-ip-dossier-panel="faults"]').waitFor({ state: "visible" });
            await page.locator('[data-ip-dossier-tab="parts"]').click();
            const partsPane = page.locator('[data-ip-dossier-panel="parts"]');
            await partsPane.waitFor({ state: "visible" });
            assert.ok(await partsPane.locator(".tech-dossier-model-diagram svg").count() > 0,
              "Selected control-valve dossier must show its detailed drawing in Parts");
            const valveSvg = partsPane.locator(".tech-dossier-model-diagram svg");
            assert.equal(await valveSvg.evaluate(node => getComputedStyle(node).direction), "ltr",
              "English technical callouts must remain LTR within the Arabic dossier");
            assert.match(await valveSvg.evaluate(node => node.textContent || ""), /Actuator|Diaphragm|Stem/);
            await page.screenshot({ path: path.join(root, "test-results", "dossier-" + width + "px.png") });
            await page.locator('[data-ip-dossier-tab="overview"]').click();
            assert.equal(
              await page.locator('[data-ip-dossier-tab="overview"]').getAttribute("aria-selected"),
              "true",
              "Overview tab must update its accessible selected state"
            );
            await page.locator("#recordDialogClose").click();
            await page.waitForFunction(() => {
              const dialog = document.querySelector("#recordDialog");
              return dialog && !dialog.open;
            }, null, { timeout: 3000 });
          }
          await page.locator('[data-ip-bottom="home"]').click();
        }

        await page.locator("#ipSettingsButton").click();
        await page.locator("#ipSettingTheme").waitFor({ state: "visible" });
        for (const selector of ['[data-tx-setting="sound"]','[data-tx-setting="narration"]','[data-tx-setting="autoRotate"]','[data-tx-setting="motion"]','[data-tx-setting="fontScale"]','[data-tx-setting="units"]','#txVoice']) {
          await page.locator("#txSettingsRoot " + selector).waitFor({ state: "visible" });
        }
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
      checks: ["responsive width", "no horizontal document overflow", "true home screenshot", "six home quick actions", "RTL/LTR switching", "all 12 category filters", "integrated sound, narration, motion, font-scale and unit settings", "actuator/valve dossier opening", "detailed drawing visible in Parts tab", "settings persistence", "uncaught page errors"]
    }, null, 2));
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
