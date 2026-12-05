## Modules

Everything is developed with "tree shaking" in mind, you can make use of
everything **ColorPicker** has to offer, however here are your main classes.

### The ColorPicker class

Initialize a certain input:

```js
import ColorPicker from "@thednp/color-picker";

const myPicker = new ColorPicker("#myPicker");
```

The package exposes the `ColorPicker` class as its default export, the
published bundles are the ESM module (`dist/js/color-picker.mjs`) and the IIFE
global (`dist/js/color-picker.js`).

### The Color class

Make use of the built in `Color` class, it is the color parsing, conversion and
formatting library of the component.

```js
import { Color } from "@thednp/color";

const myColor = new Color("#069", { format: "hsl" });

// do some stuff
const myHSLColor = new Color(myColor.toHsl());

// export to HSL string
myHSLColor.toHslString();
```

The class is also available as a static member of the component, no extra
import is needed.

```js
import ColorPicker from "@thednp/color-picker";

const myColor = new ColorPicker.Color("#069");
```

### The ColorPalette class

Create a custom color palette, it is available as the static
`ColorPicker.ColorPalette` member.

```js
import ColorPicker from "@thednp/color-picker";

const myPalette = new ColorPicker.ColorPalette(24, 10);
```

You can find a more in-depth guide in the [ColorPalette section](./USAGE.md#colorpalette).

### The internal modules

The source of the component is written with named exports, every module of the
`src/ts` folder exports its bindings by name, only the entry point keeps the
default export. The utilities are meant to be imported from the source, they
are not part of the published package surface.

```ts
// src/ts/util/getHue.ts
export const getHue = (h: number): number => {
  /* ... */
};
```

```ts
// src/ts/colorPalette.ts
export class ColorPalette {
  /* ... */
}
```

```ts
// src/ts/index.ts
export default class ColorPicker {
  /* ... */
}
```

### Import from a CDN

The ESM bundle can be imported directly from a CDN, the dependencies are
bundled in the published files.

```js
import ColorPicker from "https://cdn.jsdelivr.net/npm/@thednp/color-picker/dist/js/color-picker.mjs";

const myPicker = new ColorPicker("#myPicker");
```
