## Quickstart

### Install

You can install **ColorPicker** from NPM.

```bash
npm install @thednp/color-picker
```

```bash
pnpm add @thednp/color-picker
```

```bash
bun add @thednp/color-picker
```

```bash
vp add @thednp/color-picker
```

### CDN

You can use **ColorPicker** right away thanks to
[jsDelivr](https://www.jsdelivr.com/package/npm/@thednp/color-picker).

#### Style

Add the style to your site/app `<head>`:

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@thednp/color-picker/dist/css/color-picker.min.css"
/>
```

Right To Left Languages?

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@thednp/color-picker/dist/css/color-picker.rtl.min.css"
/>
```

#### Script

The published bundle is an IIFE, it exposes the `ColorPicker` global:

```html
<script src="https://cdn.jsdelivr.net/npm/@thednp/color-picker/dist/js/color-picker.js"></script>
```

You may want to use the ESM module?

```html
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@thednp/color-picker/dist/js/color-picker.mjs"
></script>
```

Or import it in your own module:

```js
import ColorPicker from "https://cdn.jsdelivr.net/npm/@thednp/color-picker/dist/js/color-picker.mjs";
```

#### Initialize

Depending on your chosen distribution version, you may need to initialize
**ColorPicker**, so head over to the [Browser Usage](./BROWSER.md) guide.

```js
const myPicker = new ColorPicker("#myPicker");
```

> **Note**
> The component is browser only, it enhances the DOM. There is no CommonJS
> build, the package exposes an ESM entry point and the IIFE bundle.

### Package exports

| Entry point                                 | Resolves to                     |
| ------------------------------------------- | ------------------------------- |
| `@thednp/color-picker`                      | `dist/js/color-picker.mjs`      |
| `@thednp/color-picker/color-picker.css`     | `dist/css/color-picker.css`     |
| `@thednp/color-picker/color-picker.rtl.css` | `dist/css/color-picker.rtl.css` |

The `./color-picker.scss` and the `./color-picker.rtl.scss` export paths resolve
to the compiled CSS, they are deprecated and will be removed in 4.0.0.
