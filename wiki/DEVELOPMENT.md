## Development

### Setup

- Download the [package](https://github.com/thednp/color-picker/archive/refs/heads/main.zip) from GitHub, or clone the repository;
- unpack/unzip and open the folder with your editor;
- open your terminal and navigate to the root of the unpacked folder;
- run `vp install`, it installs the dependencies and the toolchain.

The project uses [Vite+](https://viteplus.dev/guide/), the commands are run
from the repository root.

### Commands

| Command          | Description                                                 |
| ---------------- | ----------------------------------------------------------- |
| `vp install`     | Install the dependencies.                                   |
| `vp check`       | Check the formatting, the lint and the types.               |
| `vp check --fix` | Apply the safe formatting and lint fixes.                   |
| `vp test`        | Run the test suite once.                                    |
| `vp test watch`  | Run the test suite in watch mode.                           |
| `vp pack`        | Build the JavaScript bundles, the declarations and the CSS. |
| `vpr build`      | Build the bundles and verify the published files.           |
| `vpr copy`       | Copy the built assets into the demo pages.                  |
| `vpr lint:css`   | Lint the CSS sources with Stylelint.                        |
| `vp run dev`     | Start the development server on the demo page.              |

### Tests

The test suite runs in a real Chromium browser through the Playwright provider
configured in `vite.config.ts`. The tests import the test APIs from
`vite-plus/test`, Vitest is provided by Vite+ and it is not a direct
dependency of the package.

```sh
vp install
vp test
```

The coverage report is written to the `coverage` folder, the suites are:

- `test/color-picker.test.ts`, the browser suite for the `ColorPicker` class;
- `test/color-palette.test.ts`, the browser suite for the `ColorPalette` class;
- `test/fixtures/`, the markup, the locale and the interaction helpers.

### Build

```sh
vp pack
vpr copy
```

The build outputs the published files:

- `dist/js/color-picker.js`, the minified IIFE bundle with the `ColorPicker` global;
- `dist/js/color-picker.mjs`, the ESM bundle;
- `dist/js/color-picker.d.ts`, the type declarations;
- `dist/css/color-picker.css` and its right-to-left variant, copied verbatim
  from the `src/css` folder, the first pack config of the `vite.config.ts`
  copies them with its `copy` option.

The `dist` folder is committed to the repository, it must always match a fresh
build. Never edit the generated files by hand.

### Package contents

The `files` field of the `package.json` defines the published files, the
`wiki` folder is part of the package.

```sh
npm pack --dry-run
```

### Conventions

The [AGENTS.md](../AGENTS.md) file holds the architecture, the conventions and
the contribution boundaries, the [llms.txt](../llms.txt) file holds the source
map and the usage notes for the agents.
