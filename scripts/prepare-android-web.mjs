import { copyFile, mkdir, readFile, rm, stat } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "www");
// Keep the latest mobile home spacing and refreshed PWA cache in the APK bundle.
const files = [
  "index.html", "styles.css", "app.js", "manifest.webmanifest", "icon.svg",
  "icon-192.png", "icon-512.png", "sw.js", "field-lab-core.js", "field-lab.js",
  "extended-instruments.js", "advanced-calculators.js", "field-guides.js",
  "visual-library.js", "engineering-visuals.js",
  "field-workpack-core.js", "field-workpack.js",
  "professional-catalogue-data.js", "professional-catalogue-coverage.js", "professional-enrichment.js", "professional-arabic-enrichment.js", "industrial-equipment-expansion.js", "professional-catalogue.js", "global-search-core.js", "global-search.js", "global-search.css", "technical-dossiers.js", "technical-dossiers.css", "transmitter-center.js", "transmitter-center.css", "home-settings-config.js", "home-settings-enhancements.js", "home-settings-enhancements.css"
];

const html = await readFile(resolve(root, "index.html"), "utf8");
const localScripts = [...html.matchAll(/<script[^>]*src=["']([^"']+)["']/g)]
  .map(match => match[1])
  .filter(src => !src.startsWith("http") && !src.startsWith("//") && src.endsWith(".js"));
const missingScripts = localScripts.filter(src => !files.includes(src));
if (missingScripts.length) {
  throw new Error("Android web bundle omits locally linked scripts: " + missingScripts.join(", "));
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const file of files) {
  await copyFile(resolve(root, file), resolve(out, file));
}
for (const file of files) {
  const info = await stat(resolve(out, file));
  if (info.size === 0) throw new Error("Android web asset is empty: " + file);
}
console.log("Prepared Android web bundle:", files.length, "files -> www/");
console.log("Verified every locally linked JavaScript file is included.");
