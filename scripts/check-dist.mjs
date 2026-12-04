import { existsSync } from "node:fs";

/**
 * Verifies that the published bundle files exist.
 *
 * The pack configs share the `dist/js` output directory, an interrupted build
 * can leave the directory half written. This guard fails the build instead of
 * publishing a broken package.
 */
const required = [
  "dist/js/color-picker.js",
  "dist/js/color-picker.mjs",
  "dist/js/color-picker.cjs",
  "dist/js/color-picker.d.ts",
  "dist/css/color-picker.css",
  "dist/css/color-picker.min.css",
  "dist/css/color-picker.rtl.css",
  "dist/css/color-picker.rtl.min.css",
];

const missing = required.filter((file) => !existsSync(file));

if (missing.length) {
  console.error("Missing build output:\n" + missing.map((file) => `  - ${file}`).join("\n"));
  process.exit(1);
}

console.log(`Build output complete (${required.length} files).`);
