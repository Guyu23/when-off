import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const htmlPath = fileURLToPath(new URL("../docs/index.html", import.meta.url));
const html = readFileSync(htmlPath, "utf8");
let updated = html;
const snippets = [
  {
    path: "../docs/styles.css",
    marker: /(  <!-- Inline critical stylesheet: generated from styles\.css for fast first paint\. -->\n  <style>\n)[\s\S]*?(  <\/style>)/,
    unsafe: /<\/style/i,
  },
  {
    path: "../docs/app.js",
    marker: /(  <!-- Inline script from app\.js\. -->\n  <script>\n)[\s\S]*?(  <\/script>)/,
    unsafe: /<\/script/i,
  },
];
for (const { path, marker, unsafe } of snippets) {
  const source = readFileSync(fileURLToPath(new URL(path, import.meta.url)), "utf8");
  if (!marker.test(updated)) throw new Error("Missing inline marker for " + path);
  if (unsafe.test(source)) throw new Error("Inline-unsafe closing tag in " + path);
  updated = updated.replace(marker, (_, start, end) => start + source + end);
}
if (process.argv.includes("--check")) {
  if (updated !== html) {
    console.error("Inline assets are stale. Run node scripts/sync-landing-assets.mjs before publishing.");
    process.exitCode = 1;
  }
} else if (updated !== html) {
  writeFileSync(htmlPath, updated);
}
