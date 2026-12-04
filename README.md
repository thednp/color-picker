## ColorPicker

[![Coverage Status](https://coveralls.io/repos/github/thednp/color-picker/badge.svg)](https://coveralls.io/github/thednp/color-picker)
[![ci](https://github.com/thednp/color-picker/actions/workflows/ci.yml/badge.svg)](https://github.com/thednp/color-picker/actions/workflows/ci.yml)
[![jsDeliver](https://img.shields.io/jsdelivr/npm/hw/@thednp/color-picker)](https://www.jsdelivr.com/package/npm/@thednp/color-picker)
[![NPM Version](https://img.shields.io/npm/v/@thednp/color-picker.svg)](https://www.npmjs.com/package/@thednp/color-picker)
[![typescript version](https://img.shields.io/badge/typescript-7.0.2-brightgreen)](https://www.typescriptlang.org/)
[![vite-plus version](https://img.shields.io/badge/vite--plus-1.9.0-brightgreen)](https://viteplus.dev/)

The feature rich **ColorPicker** component for the modern web, sourced with TypeScript, Vitest tested, WAI-ARIA compliant and lots of goodies. In addition, it features its own version of [TinyColor](https://github.com/bgrins/TinyColor) called simply [Color](http://github.com/thednp/color).

**ColorPicker** can use existing colour palettes or generate custom ones via DATA API configuration. If you want to play, check out [this codepen](https://codepen.io/thednp/pen/WNdRWPN) I've setup for you. Have fun!

[![image](./docs/img/color-picker.png)](http://thednp.github.io/color-picker)

## Highlights

- Accessibility Focus for WAI-ARIA compliance
- TypeScript sourced code base
- Framework agnostic and flexible design
- Supporting HEX(a), RGB(a), HSL(a), HWB(a), HSV, LAB, LCH, OKLab and OKLCH color formats
- Color values are serialized with the CSS Color 4 Module syntax
- Supports keyboard and touch events
- Automatic repositioning of the popup dropdown on show / window scroll
- Plain CSS sources with minimal style required
- Vitest tested
- Right To Left Languages Supported
- light footprint, `16kb` in size when minified and gZipped

## Install

```bash
pnpm install @thednp/color-picker
```

```bash
yarn add @thednp/color-picker
```

```bash
npm install @thednp/color-picker
```

```bash
deno add npm:@thednp/color-picker@latest
```

## Wiki

For an in depth guide on all things **ColorPicker**, check out the wiki pages:

- [Home](https://github.com/thednp/color-picker/wiki) - the **ColorPicker** wiki home.
- [NPM](https://github.com/thednp/color-picker/wiki/NPM) - quick installation guide.
- [CDN Link](https://github.com/thednp/color-picker/wiki/CDN) - quick implementation guide.
- [Usage](https://github.com/thednp/color-picker/wiki/Usage) - an in-depth browser usage.
- [ES6+](https://github.com/thednp/color-picker/wiki/ES6) - your usual quick ES6+ guide.
- [Node.js](https://github.com/thednp/color-picker/wiki/Node.js) - is this a thing?

## Documentation

- [Changelog](CHANGELOG.md) - the release history of the package.
- [llms.txt](llms.txt) - the agent guide, the source map and the usage notes.
- [Demo](https://thednp.github.io/color-picker) - the hosted demo site.
- [Agent guide](AGENTS.md) - the architecture, the commands and the conventions.

## Browser Usage

Download the [latest package](https://github.com/thednp/color-picker/archive/master.zip). unpack and inspect the contents. You need to copy the `color-picker.js` and `color-picker.css` or their minified variations to your app `assets` folders as follows.
Link the required CSS in your document `<head>` tag

```html
<link href="../assets/css/color-picker.css" rel="stylesheet" />
```

The stylesheets are published in the `dist/css` folder, the plain CSS sources are in the `src/css` folder. The right-to-left variant is published as `color-picker.rtl.css`.

Link the required JS in your document `<body>` tag, though it should work in the `<head>` as well

```html
<script src="../assets/js/color-picker.js"></script>
```

Now you can initialize the function for your elements at the end of your `<body>` tag

```html
<script>
  var myPicker = new ColorPicker("input.SELECTOR");
</script>
```

To use the DATA-API, you can provide for instance the `data-format="hex"`, and other specific attributes like so:

```html
<label for="myPicker">Color Label</label>
<div class="color-picker">
  <input
    id="myPicker"
    name="myPicker"
    data-function="color-picker"
    data-format="hex"
    data-color-presets="red,green,blue"
    class="color-preview"
    value="#069"
  />
</div>
```

The `data-function="color-picker"` attribute is useful for mass initialization, [check this usage section of the wiki](https://github.com/thednp/color-picker/wiki/Usage#initialize-multiple-targets).

## Color Formats

The `format` option and the `data-format` attribute accept the following color formats:

| Format  | Color value example                   | Color form components              |
| ------- | ------------------------------------- | ---------------------------------- |
| `hex`   | `#f00`                                | a single hexadecimal value         |
| `rgb`   | `rgb(255 0 0)`                        | red, green, blue, alpha            |
| `hsl`   | `hsl(0deg 100% 50%)`                  | hue, saturation, lightness, alpha  |
| `hwb`   | `hwb(0deg 0% 0%)`                     | hue, whiteness, blackness, alpha   |
| `hsv`   | `hsv(0 100% 100%)`                    | hue, saturation, brightness, alpha |
| `lab`   | `lab(54.29054 80.80493 69.89096)`     | lightness, a axis, b axis, alpha   |
| `lch`   | `lch(54.29054 106.83718 40.85766deg)` | lightness, chroma, hue, alpha      |
| `oklab` | `oklab(0.62796 0.22486 0.12585)`      | lightness, a axis, b axis, alpha   |
| `oklch` | `oklch(0.62796 0.25768 29.23391deg)`  | lightness, chroma, hue, alpha      |

All the color values are serialized with the CSS Color 4 Module syntax, the `hsv` format being the only exception, as it is not a CSS color function.

Every color space is also available as a getter on the `ColorPicker` instance, `rgb`, `hsl`, `hwb`, `hsv`, `lab`, `lch`, `oklab` and `oklch`, all of them returning the color components as an object.

```javascript
const myPicker = new ColorPicker("#myPicker");

myPicker.rgb; // { r: 255, g: 0, b: 0, a: 1 }
myPicker.hsl; // { h: 0, s: 1, l: 0.5, a: 1 }
myPicker.oklch; // { l: 0.62796, c: 0.25768, h: 29.23391, alpha: 1 }
```

The `rgb`, `hsl`, `hwb` and `hsv` getters return the values in the `[0, 1]` range, the `lab` and the `lch` getters return the lightness in the `[0, 100]` range, the `oklab` and the `oklch` getters return the lightness in the `[0, 1]` range, the hues are always in degrees.

## Stylesheets

The component ships with the plain CSS sources, the compiled stylesheets are published in the `dist/css` folder.

```html
<link rel="stylesheet" href="@thednp/color-picker/dist/css/color-picker.css" />
```

The `./color-picker.scss` and the `./color-picker.rtl.scss` export paths resolve to the compiled CSS, they are deprecated and will be removed in 4.0.0.

```html
<link rel="stylesheet" href="@thednp/color-picker/color-picker.css" />
```

## Initialize INPUT

```javascript
import ColorPicker from "@thednp/color-picker";

const myPicker = new ColorPicker("#myPicker");
```

## Thanks

- Dimitris Grammatikogiannis for his [initial project](https://codepen.io/dgrammatiko/pen/zLvXwR) as well as testing and contributions
- Serhii Kulykov for his [Vanilla Colorful](https://github.com/web-padawan/vanilla-colorful)
- Brian Grinstead for his [TinyColor](https://github.com/bgrins/TinyColor)
- Jonathan Neal for his [convert-colors](https://github.com/jonathantneal/convert-colors)
- Peter Dematté for his [colorPicker](http://www.dematte.at/colorPicker/)
- Ștefan Petre at eyecon for his [colorPicker](https://www.eyecon.ro/colorpicker/)
- Brian Teeman for his [patience](https://github.com/joomla/joomla-cms/pull/35639)

## License

**ColorPicker** is released under the [MIT License](https://github.com/thednp/color-picker/blob/master/LICENSE).
