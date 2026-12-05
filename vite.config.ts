import { resolve } from "node:path";
import { configDefaults, defineConfig } from "vite-plus";
import { playwright } from "vite-plus/test/browser-playwright";
import pkg from "./package.json" with { type: "JSON" };

const NAME = "ColorPicker";

const year = new Date().getFullYear();
const publishYear = 2022;
const years = year > publishYear ? `${publishYear}-${year}` : `${year}`;
const banner = `/*!
* ColorPicker v${pkg.version} (${pkg.homepage})
* Copyright ${years} © ${pkg.author}
* Licensed under MIT (https://github.com/thednp/color-picker/blob/main/LICENSE)
*/`;
const miniBanner = `/*! ColorPicker v${pkg.version} | ${pkg.author} © ${year} | ${pkg.license}-License */`;

const entry = { "color-picker": resolve(__dirname, "src/ts/index.ts") };
const outDir = "dist/js";
// The stylesheets are plain CSS, they are published exactly as they are
// written: no bundling, no minification and no lowering. The first pack config
// copies them next to the JavaScript bundles.
const cssOutDir = "dist/css";
// The published bundles are self-contained, the runtime dependencies are
// inlined instead of being left as external imports. The declarations keep
// referencing the packages, so the types stay shared with the consumers.
const deps = {
  alwaysBundle: ["@thednp/color", "@thednp/shorty"],
  onlyBundle: false as const,
  dts: {
    neverBundle: ["@thednp/color", "@thednp/shorty"],
  },
};

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    ignorePatterns: ["dist/**", "docs/**"],
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    ignorePatterns: ["dist/**", "docs/**"],
    options: { typeAware: true, typeCheck: true },
  },
  test: {
    // Vitest v4 compatibility: preserve mock call history.
    // Remove after tests no longer rely on calls from setup or earlier tests.
    // https://viteplus.dev/guide/vitest-v5#remove-unneeded-compatibility-settings
    // https://vitest.dev/guide/migration/#clearmocks-is-enabled-by-default
    clearMocks: false,
    css: true,
    globals: true,
    // the scratch files are not part of the library source.
    exclude: [...configDefaults.exclude, "**/experiments/**"],
    coverage: {
      provider: "istanbul",
      reporter: ["html", "text", "lcov"],
      enabled: true,
      include: ["src/ts/**/*.{ts,tsx}"],
    },
    browser: {
      locators: {
        // Vitest v4 compatibility: keep partial, case-insensitive locator matching.
        // Remove after updating locators for full, case-sensitive matches.
        // https://viteplus.dev/guide/vitest-v5#remove-unneeded-compatibility-settings
        // https://vitest.dev/guide/migration/#locators-are-strict-by-default
        exact: false,
      },
      provider: playwright(),
      enabled: true,
      headless: true,
      instances: [
        {
          browser: "chromium",
        },
      ],
    },
  },
  base: "./",
  resolve: {
    alias: {
      "~": resolve(__dirname, "src"),
    },
  },
  pack: [
    {
      // IIFE
      format: "iife",
      banner: miniBanner,
      entry,
      outDir,
      // The pack configs share the output folders, the clean up runs once for
      // all of them, before the first build.
      clean: [outDir, cssOutDir],
      // The stylesheets are copied verbatim, they never enter the bundler.
      copy: { from: "src/css/*.css", to: cssOutDir },
      deps,
      outputOptions: {
        codeSplitting: false,
        // The IIFE is minified, no source comment survives.
        comments: false,
        // tsdown appends the format suffix to IIFE entries, the published
        // bundle keeps the `color-picker.js` file name.
        entryFileNames: "[name].js",
      },
      platform: "browser",
      target: "esnext",
      sourcemap: true,
      minify: true,
      globalName: NAME,
    },
    {
      // ESM
      format: "esm",
      banner,
      entry,
      outDir,
      deps,
      outputOptions: {
        codeSplitting: false,
        // Keep the license banner and the JSDoc, drop the annotations,
        // the coverage directives are grouped with them by rolldown.
        comments: { legal: true, annotation: false, jsdoc: true },
      },
      platform: "neutral",
      target: "esnext",
      sourcemap: true,
      dts: {
        sourcemap: true,
        sideEffects: false,
      },
      outExtensions: () => ({ js: ".mjs", dts: ".d.ts" }),
    },
  ],
});
