# Changelog

All the notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.1.0] - 2026-12-08

- The stylesheet gained a small utility layer, the component adds the
  `cp-plain`, `cp-list`, `cp-touch` and `cp-w-full` classes to its own generated
  elements. The utility classes come first in the stylesheet, so the state rules
  of the component always override them, and the user facing classes keep all
  their declarations.
- The transitions of the dropdown, the appearance buttons and the scrollable
  options list are inside a
  `@media (prefers-reduced-motion: no-preference)` block now, the motion only
  runs for visitors who did not ask for reduced motion. The
  `--dropdown-transition`, the `--btn-transition` and the `--options-transition`
  custom properties still theme them.
- The dark theme follows the `@media (prefers-color-scheme: dark)` media query
  now, the stylesheet carries the light theme by default. The
  `.color-picker.light` class of 3.0.2 is gone, the custom properties still
  override both themes. **This is a breaking change** for the users of the
  class, they can drop it and let the media query do the work.
- The dropdown scrollbars have a single consistent implementation, the
  `--scrollbar-thumb`, the `--scrollbar-track` and the `--scrollbar-thumb-hover`
  custom properties replace the `--dropdown-scrollbar-bg` and the
  `--dropdown-scrollbar-bg-hover` ones, they are defined for both themes.
- The demo has a header with the logo, the RTL switch, the npm link and a color
  scheme switcher that previews both themes, a basic usage section with code
  samples and a live example, and the regular input section is renamed to
  Initialization Options.

## [3.0.2] - 2026-12-07

- The stylesheets have a light theme, the `.color-picker.light` class overrides
  the dropdown, knob, input and option colors. The Solid ColorPicker component
  publishes these stylesheets and uses the class for its `theme` option.
- The border radii are customizable, the `--general-radius`, `--button-radius`
  and `--dropdown-radius` custom properties replace the hardcoded values.
- The dropdowns have custom scrollbars, the Firefox and the WebKit variants are
  styled with the `--scrollbar-thumb` and the `--scrollbar-track` custom
  properties.
- The appearance buttons have a focus ring while they contain the focus, the
  `:focus-within` selector joins the `:focus` and the `:hover` ones.
- The menu dropdown no longer carries the `scrollable` class, the presets list
  handles its own scrolling.

## [3.0.1] - 2026-12-07

- The stylesheets are copied into `dist/css` exactly as they are written, they
  no longer go through the Lightning CSS pipeline of Vite+: no bundling, no
  minification and no lowering of the native nesting. The first pack config of
  the `vite.config.ts` copies them with its `copy` option.
- The `color-picker.min.css` and the `color-picker.rtl.min.css` files are gone,
  the stylesheets are published as they are written, the right-to-left variant
  imports the base stylesheet with `@import`.
- The build guard script is gone, `vp pack` builds the published files and the
  `build` script of the `package.json` runs it directly.
- The `@thednp/color` dependency was updated to v2.0.2 and the `@thednp/shorty`
  dependency to v2.1.2.
- The ESM bundle and the declarations no longer carry the license banner, the
  IIFE bundle keeps its one line banner.
- The documentation follows the stylesheet changes, the CDN links point at the
  plain stylesheets and the install guide mentions the package managers.

## [3.0.0] - 2026-12-05

The color values are serialized with the CSS Color 4 Module syntax now, the
output of the `rgb` and the `hsl` formats changed, this is a breaking change.

### Added

- The **HSV**, **LAB**, **LCH**, **OKLAB** and **OKLCH** color formats, the
  `format` option and the `data-format` attribute accept them.
- The `lab`, `lch`, `oklab` and `oklch` getters on the `ColorPicker` instance,
  they return the color components as an object, like the `rgb`, `hsl`, `hwb`
  and `hsv` getters.
- A single declarative color format table, `src/ts/util/colorFormats.ts`, it
  drives the color form, the parsing, the serialization and the ARIA labels of
  every format.
- The `CHANGELOG.md` and the `llms.txt` files.
- The demo showcases the nine color spaces, with linked pickers, live value
  readouts and copy to clipboard buttons.
- The `updateColor()` method updates the component after a colour change, it
  computes the colour format values once and shares them with the appearance
  label and the colour form.
- The `wiki/` folder, the documentation pages live in the repository now, the
  GitHub wiki is gone. The pages are the quickstart, the API guide, the
  browser usage, the module notes and the development guide, they are
  published with the package.
- The `ColorPalette` class is documented in the usage guide, its constructor
  arguments, its properties and its usage as the `colorPresets` option.

### Changed

- The color values are serialized with the **CSS Color 4 Module** syntax,
  `rgb(255 0 0)`, `hsl(0deg 100% 50%)`, `lab(54.29054 80.80493 69.89096)`,
  `oklch(0.62796 0.25768 29.23391deg)`. The `hsv` format is the only
  exception, it is not a CSS color function.
- The color form components are parsed in their **native CSS units**, the hue
  is in degrees and the saturation, the lightness and the alpha are in percent.
- The stylesheets are plain CSS now, the Sass sources and the Sass build are
  gone. The stylesheets are bundled and lowered by the Lightning CSS pipeline
  of Vite+.
- The toolchain moved to Vite+, the Deno and the standalone Vite setups are
  gone, the tests run in a real Chromium browser.
- The `@thednp/color` dependency was updated to v2 and the `@thednp/shorty`
  dependency to v2.1.
- The documentation was refreshed, the README, the agent guide and the
  `llms.txt` describe the plain CSS sources, the color space getters and the
  `ColorPicker.ColorPalette` static member.
- The publish pipeline does not update the dependencies anymore, the
  published bundles are the ones the CI tested.
- The drag interaction is about **80% faster**, the forced synchronous layouts
  are gone from the pointer move path. The size of the visual controls is
  cached and refreshed on show, on resize and on drag start, the position of
  the dragged control is cached and refreshed on drag start and on scroll, and
  the visual styles are only written when they change.
- The colour format values are computed once per update, the conversions are
  shared by the appearance label, the colour form and the serialised value,
  and the HSV and the HSL components are converted once per update too.
- The sources use named exports, every module of the `src/ts` folder exports
  its bindings by name, only the entry point keeps the default export. The
  published package surface is unchanged, `import ColorPicker from
  "@thednp/color-picker"` is still the way to go.
- The `README.md`, the `llms.txt` and the `AGENTS.md` files link the wiki
  pages of the repository, the GitHub wiki links are gone.

### Removed

- The CSS source maps, the stylesheets are bundled and lowered by the
  Lightning CSS pipeline of Vite+.
- The `sass`, the `stylelint-config-standard-scss` and the `stylelint-scss`
  development dependencies.
- The `color-picker.scss` and the `color-picker.rtl.scss` sources.
- The `./color-picker.scss` and the `./color-picker.rtl.scss` export paths, the
  package exposes the plain CSS paths only.
- The CommonJS bundle and the `require` export condition, the component
  enhances the DOM and it is browser only. The published files are the IIFE
  bundle, the ESM bundle, the type declarations and the stylesheets.

### Fixed

- The HSL and the HWB inputs produced the wrong colors, the hue was divided
  by 360 and the saturation and the lightness by 100 before the conversion, a
  hue of 270 produced white instead of purple.
- The hue control could report 360° for the colors with a 0° hue, the LAB to
  RGB conversion of the red sample was one of them.
- The HSL saturation label showed the HSV saturation.
- The input background was white on white for the HSV format, the HSV value is
  not a valid CSS color.
- The published bundles no longer ship the coverage directives.

## [2.0.4] - 2025-05-28

- The dependencies, the workflows and the SCSS sources were updated.
- The test suite was migrated to Vitest.

## [2.0.3] - 2024-11-23

- The dependencies were updated, the CodeQL workflow was added.

## [2.0.2] - 2024-09-19

- The build configuration and the CI workflow were fixed.

## [2.0.1] - 2024-08-11

- The published bundles were fixed.

## [2.0.0] - 2024-08-11

- The component was rewritten in TypeScript, the web component wrapper was
  dropped.
- The `colorNames` and the `colorPickerLabels` are exported as public static
  members.
- The ES6, the CommonJS and the IIFE bundles are published, with the type
  declarations.

## [1.0.1] - 2022-06-15

- The dependencies and the README were updated.

## [1.0.0] - 2022-05-02

- The first stable release of the TypeScript sources.

## [0.0.2] - 2022-04-23

- The alpha releases, the DATA API and the JSDoc typings.

[3.0.0]: https://github.com/thednp/color-picker/compare/v2.0.4...v3.0.0
[2.0.4]: https://github.com/thednp/color-picker/compare/v2.0.3...v2.0.4
[2.0.3]: https://github.com/thednp/color-picker/compare/v2.0.2...v2.0.3
[2.0.2]: https://github.com/thednp/color-picker/compare/v2.0.1...v2.0.2
[2.0.1]: https://github.com/thednp/color-picker/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/thednp/color-picker/compare/v1.0.1...v2.0.0
[1.0.1]: https://github.com/thednp/color-picker/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/thednp/color-picker/compare/v0.0.2...v1.0.0
[0.0.2]: https://github.com/thednp/color-picker/compare/v0.0.1...v0.0.2
