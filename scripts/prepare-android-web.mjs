import { copyFile, mkdir, rm } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "www");
const files = [
  "index.html", "styles.css", "app.js", "manifest.webmanifest", "icon.svg",
  "icon-192.png", "icon-512.png", "sw.js", "field-lab-core.js", "field-lab.js",
  "extended-instruments.js", "advanced-calculators.js", "field-guides.js",
  "visual-library.js", "engineering-visuals.js", "vayron-observer.js"
];
await rm(out, { recursive:true, force:true });
await mkdir(out, { recursive:true });
for (const file of files) {
  await copyFile(resolve(root, file), resolve(out, file));
}
console.log("Prepared Android web bundle:", files.length, "files -> www/");
