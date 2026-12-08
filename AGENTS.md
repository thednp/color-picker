# @thednp/color-picker

## Project Overview

`@thednp/color-picker` is a framework agnostic, WAI-ARIA compliant
**ColorPicker** component written in TypeScript. The default export is the
`ColorPicker` class in `src/ts/index.ts`; it enhances an `<input type="text">`
element with a popup menu, a palette of presets and a generated color palette.
`ColorPalette` in `src/ts/colorPalette.ts` generates evenly distributed hue,
lightness and saturation palettes and is exposed as the static
`ColorPicker.ColorPalette` member.

The component supports HEX(a), RGB(a), HSL(a), HWB(a), HSV, LAB, LCH, OKLAB and
OKLCH values, CSS Color 4 flavours for all of them but HSV, keyboard and touch
input, right-to-left languages and a DATA API for declarative configuration.

## Project Map

- `src/ts/index.ts`: public `ColorPicker` class, static API and markup logic.
- `src/ts/colorPalette.ts`: `ColorPalette` class and palette generation.
- `src/ts/interface/`: public option, label and color name types.
- `src/ts/util/`: DOM helpers for the menu, controls, form and markup.
- `src/css/`: plain CSS sources; `color-picker.css` and `color-picker.rtl.css`.
- `wiki/`: the documentation pages; the quickstart, the API guide, the browser
  usage, the module notes and the development guide.
- `test/color-picker.test.ts`: browser suite for the `ColorPicker` class.
- `test/color-palette.test.ts`: browser suite for the `ColorPalette` class.
- `test/fixtures/`: markup, locale and interaction helpers used by the tests.
- `docs/`: GitHub Pages demo site; the built bundle and the stylesheets are
  copied into `docs/js` and `docs/css`.
- `experiments/`: local scratch files; not library source.
- `vite.config.ts`: Vite+ build, check, test and staged-file configuration.
- `dist/`: generated package bundles and declarations; never edit by hand.

## Development Commands

Use Vite+ commands from the repository root:

```sh
vp install                 # Install dependencies after pulling changes.
vp check                   # Check formatting, lint, and TypeScript types.
vp check --fix             # Apply safe formatting and lint fixes.
vp test                    # Run the test suite once.
vp test watch              # Run tests in watch mode.
vp pack                    # Build the JS bundles and the declarations, copy the CSS.
vpr build                  # Build the published files.
vpr copy                   # Copy the built assets into the docs site.
vpr lint:css               # Lint the CSS sources with Stylelint.
vp run dev                 # Run the package.json development script.
vp toolchain               # Inspect active Vite+ tool versions.
```

`vp test`, `vp build`, and `vp dev` are built-in commands. Use `vp run <name>`
(or `vpr <name>`) when intentionally invoking a `package.json` script or
configured task with that name. Run TypeScript scripts with `vpx <file>` rather
than adding `tsx` or `ts-node`.

The migration to Vite+ is complete. Do not reintroduce Deno, direct Vitest,
standalone Vite or `vite-plugin-dts` commands into new work.

## Code Conventions

- Follow the existing strict TypeScript configuration and avoid `any` in new
  library code.
- Keep relative source imports consistent with existing files. Tests may use the
  `~` alias for `src`.
- Keep DOM helpers small and focused in `src/ts/util/`, not in the public class.
- Every module in `src/ts` exports its bindings by name; only
  `src/ts/index.ts` keeps a default export, it is the published package
  surface. Import the entry point as a type with `import type ColorPicker from
  ".."` in the utilities, the type only imports keep the module graph acyclic.
- Preserve the public `ColorPicker` and `ColorPalette` constructors, exports,
  method signatures and DATA API behavior unless a specification explicitly
  approves a breaking change.
- The published package surface must keep its file names: `dist/js/color-picker.js`
  (IIFE), `dist/js/color-picker.mjs` (ESM), `dist/js/color-picker.d.ts` (types)
  and the CSS output in `dist/css`. There is no CommonJS build, the component
  enhances the DOM and it is browser only.
- The published bundles inline `@thednp/color` and `@thednp/shorty`; the
  declarations keep referencing those packages so consumer types stay shared.
- Keep the component accessible: preserve WAI-ARIA attributes, keyboard and
  touch event handling, and focus management.
- Preserve CSS class names, custom properties and the RTL build unless a
  reviewed change or approved API change requires it.
- The stylesheets are plain CSS, they are copied into `dist/css` exactly as
  they are written, they do not go through the bundler: no bundling, no
  minification and no lowering of the native nesting. Do not reintroduce Sass.
- The stylesheet has a small `cp-` utility layer, the markup utilities add it
  to the generated elements. The utilities come first in the stylesheet, so
  the state rules can override them, and the user facing classes, such as
  `btn-appearance`, keep all their declarations.
- The transitions live in a single
  `@media (prefers-reduced-motion: no-preference)` block, the motion is an
  enhancement, the `--dropdown-transition`, the `--btn-transition` and the
  `--options-transition` custom properties still theme them.
- The pointer move path must not read the layout, the `offsetWidth`, the
  `offsetHeight`, the `getBoundingClientRect` and the scroll offsets force a
  synchronous layout. The size of the visual controls is cached and refreshed
  on show, on resize and on drag start, the position of the dragged control is
  cached and refreshed on drag start and on scroll.
- Add or update JSDoc for public API changes. Update `README.md`,
  `CHANGELOG.md`, `llms.txt`, the `wiki/` pages and the `docs/` demo when
  consumer-facing behavior or usage changes.

## Testing

Import test APIs from `vite-plus/test`. Tests run in a real Chromium browser
through the Playwright provider configured in `vite.config.ts`. Add regression
coverage for every bug fix and tests for every new public behavior. Vitest is
provided by Vite+, so neither `vitest` nor `@vitest/ui` is a direct dependency.

Run `vp check` and `vp test` for source or test changes. Also run `vp pack` when
changing package entry points, build configuration, declarations, public
exports or CSS sources. Use `vp check --continue-on-error` when collecting
multiple independent diagnostics.

## Boundaries

- Always preserve unrelated and uncommitted user work.
- Always add regression tests for correctness fixes.
- Ask before adding dependencies, changing public API compatibility, altering
  package exports, or making broad architectural changes.
- Never commit secrets or edit `node_modules/`, `coverage/`, or `dist/` by hand.
- Never remove or weaken failing tests merely to make validation pass.
- Do not modify the generated Vite+ section by hand; `vp config` owns the
  content between its markers. Keep project-specific guidance outside them.

<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Running Scripts

Run TypeScript and JavaScript files with `vpx <file>`, for example `vpx ./scripts/seed.ts --dry-run`. It handles enums, decorators, JSX, and tsconfig `paths`, so do not add `tsx` or `ts-node` to run scripts. `vpx --watch <file>` reruns the file when a file it uses changes, in place of `tsx watch`. `vp node <file>` runs plain Node.js.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->
