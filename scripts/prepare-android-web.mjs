import { copyFile, mkdir, readFile, rm } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "www");
const files = [
  "index.html", "styles.css", "app.js", "manifest.webmanifest", "icon.svg",
  "icon-192.png", "icon-512.png", "sw.js", "field-lab-core.js", "field-lab.js",
  "extended-instruments.js", "advanced-calculators.js", "field-guides.js",
  "visual-library.js", "engineering-visuals.js", "vayron-observer.js",
  "professional-catalogue-data.js", "professional-catalogue.js"
];

const html = await readFile(resolve(root, "index.html"), "utf8");
const localScripts = [...html.matchAll(/<script\\b[^>]*\\bsrc=["']([^"']+)["']/g)]
  .map(match => match[1])
  .filter(src => !/^(?:https?:)?\\/\\//i.test(src) && /\\.js(?:[?#].*)?$/i.test(src))
  .map(src => src.split(/[?#]/)[0]);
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
  const { size } = await import("node:fs/promises").then(fs => fs.stat(resolve(out, file)));
  if (size === 0) throw new Error("Android web asset is empty: " + file);
}
console.log("Prepared Android web bundle:", files.length, "files -> www/");
console.log("Verified every locally linked JavaScript file is included.");
