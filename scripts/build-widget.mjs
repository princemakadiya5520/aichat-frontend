import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const srcPath = resolve(root, "widget/chatbot-widget.js");
const outDir = resolve(root, "public");
const outPath = resolve(outDir, "widget.js");

const source = readFileSync(srcPath, "utf8");

// Safe lightweight minification preserving string literals and regexps via esbuild (bundled with Vite)
let minified = source;
try {
  const esbuild = await import("esbuild");
  const result = await esbuild.transform(source, {
    loader: "js",
    minify: true,
    target: "es2019",
  });
  minified = result.code;
} catch {
  // Fallback: strip leading/trailing whitespace on lines & block comments only if esbuild unavailable
  minified = source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("//"))
    .join("\n");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, minified, "utf8");

const rawBytes = Buffer.byteLength(minified, "utf8");
const gzBytes = gzipSync(minified).length;
const limitBytes = 25 * 1024;

console.log(
  `Widget built -> public/widget.js | raw: ${(rawBytes / 1024).toFixed(2)} KB (${rawBytes} B) | gzip: ${(gzBytes / 1024).toFixed(2)} KB (${gzBytes} B)`
);
if (rawBytes > limitBytes) {
  console.error(`ERROR: Widget exceeds 25KB raw target (${rawBytes} > ${limitBytes})`);
  process.exit(1);
}
