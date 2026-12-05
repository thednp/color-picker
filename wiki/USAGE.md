## Usage

**ColorPicker** creates a new instance given the appropriate
[markup](./BROWSER.md#markup). The constructor comes with many properties,
event listeners and other tools, on this page we are documenting the most
important properties and public methods.

On initialization, the constructor creates the additional elements for the two
dropdown elements: one for the **ColorPicker** itself and one for the color
presets (if enabled).

### Parameters

- _target_: `HTMLInputElement` | `string` — an `<input>` element or a selector string;
- _config_: `Object` | `undefined` — the instance options are all optional.

```js
import ColorPicker from "@thednp/color-picker";

const myPicker = new ColorPicker("#myPicker", { format: "hsl" });
```

### Options

| Option            | Type                                     | Default | Description                                                                                                      |
| ----------------- | ---------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------- |
| `format`          | `ColorFormats`                           | `rgb`   | Sets the instance color format, see the [color formats](#color-formats).                                         |
| `colorLabels`     | `string` \| `string[]`                   | —       | Allows you to customize or translate the color appearance labels, 17 values.                                     |
| `componentLabels` | `ColorPickerLabels` \| `string` (JSON)   | —       | Allows you to customize or translate all the internal component labels.                                          |
| `colorPresets`    | `string` \| `string[]` \| `ColorPalette` | `false` | The colors of the presets menu, a list of colors or a [ColorPalette](#colorpalette).                             |
| `colorKeywords`   | `string` \| `string[]`                   | `false` | A list of explicit defaults (EG: `transparent`, `initial`), serves the [`hasNonColor`](#get-hasnoncolor) getter. |

```js
const myPicker = new ColorPicker("#myPicker", {
  format: "hex",
  colorPresets: new ColorPicker.ColorPalette(0, 12, 10, 80),
  colorKeywords: "transparent,initial,inherit",
});
```

### Color formats

The `format` option and the `data-format` attribute accept the following color
formats:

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

All the color values are serialized with the CSS Color 4 Module syntax, the
`hsv` format being the only exception, as it is not a CSS color function.

### Getter ranges

Every color space is also available as a getter on the `ColorPicker` instance,
all of them return the color components as an object.

| Getter  | Components           | Ranges                                            |
| ------- | -------------------- | ------------------------------------------------- |
| `rgb`   | `{ r, g, b, a }`     | the channels in `[0, 255]`, the alpha in `[0, 1]` |
| `hsl`   | `{ h, s, l, a }`     | all in `[0, 1]`, the hue is a fraction of a turn  |
| `hwb`   | `{ h, w, b, a }`     | all in `[0, 1]`, the hue is a fraction of a turn  |
| `hsv`   | `{ h, s, v, a }`     | all in `[0, 1]`, the hue is a fraction of a turn  |
| `lab`   | `{ l, a, b, alpha }` | the lightness in `[0, 100]`                       |
| `lch`   | `{ l, c, h, alpha }` | the lightness in `[0, 100]`, the hue in degrees   |
| `oklab` | `{ l, a, b, alpha }` | all in `[0, 1]`                                   |
| `oklch` | `{ l, c, h, alpha }` | all in `[0, 1]`, the hue in degrees               |

```js
const myPicker = new ColorPicker("#myPicker");

myPicker.rgb; // { r: 255, g: 0, b: 0, a: 1 }
myPicker.hsl; // { h: 0, s: 1, l: 0.5, a: 1 }
myPicker.oklch; // { l: 0.62796, c: 0.25768, h: 29.23391, alpha: 1 }
```

### Markup

**ColorPicker** comes with a wide range of DATA API attributes, to configure
everything to your need.

For WAI-ARIA compliance, the **ColorPicker** allows you to set all the
[component labels](https://github.com/thednp/color-picker/blob/main/src/ts/util/colorPickerLabels.ts)
and the [color names](https://github.com/thednp/color-picker/blob/main/src/ts/util/colorNames.ts)
via DATA API and JSON strings, for instance this is how to configure another
language with ColorPicker:

```html
<label for="picker">Some label relevant to your context</label>
<div class="color-picker">
  <input
    type="text"
    value="rgb(0,160,10)"
    class="color-preview btn-appearance"
    name="picker"
    id="picker"
    data-function="color-picker"
    data-format="rgb"
    data-component-labels='{"pickerLabel": "Custom Colour Picker", ...}'
    data-color-labels="white, black, ...."
  />
</div>
```

- The `data-function="color-picker"` attribute is the default selector used by the [init](#init) callback;
- The `data-component-labels` attribute sets all the labels of the HTML markup elements;
- The `data-color-labels` sets the color appearance labels, very useful for accessibility purposes. The value you set for the `data-color-labels` must match the amount (17), order and meaning;
- The `autocomplete="off"` and `spellcheck="false"` attributes could prove useful for both aesthetics and functionality;
- **Note**: the markup is important, you must keep the `color-picker`, `btn-appearance` and `color-preview` class names for layout consistency.

The full markup reference is in the [Browser Usage](./BROWSER.md#data-api) guide.

### JavaScript

When using the **ColorPicker**, an initialization script is required, you can use the following:

```js
import ColorPicker from "@thednp/color-picker";

// initialize a specific `<input>`
const myPicker = new ColorPicker("#myPicker");

// initialize all targets with the DATA API
const { init, selector } = ColorPicker;
[...document.querySelectorAll(selector)].forEach(init);
```

### Static Methods

The perfect time to talk about the static methods, they are all related to initialization.

#### init

The initialization callback that makes use of the internally defined `[data-function="color-picker"]` selector and enables initialization for multiple `<input>` targets at once.

```js
const { init, selector } = ColorPicker;
[...document.querySelectorAll(selector)].forEach(init);
```

#### getInstance

Returns the `ColorPicker` instance for a given target.

```js
const mySpecificInstance = ColorPicker.getInstance(mySpecificTarget);

// do some work with public methods
mySpecificInstance.showPicker();

// or check some specific property
if (mySpecificInstance.isDark) {
  // do something about that
}
```

#### selector

The default DATA API selector, `[data-function="color-picker"]`.

```js
document.querySelectorAll(ColorPicker.selector);
```

#### version

The version of the package, it is the `version` field of the `package.json`.

```js
ColorPicker.version; // => "3.0.0"
```

#### Color

The bundled [Color](https://github.com/thednp/color) class, the color parsing,
conversion and formatting library used by the component.

```js
const myColor = new ColorPicker.Color("#069");

myColor.toHslString();
```

#### ColorPalette

The palette generator, see the [ColorPalette](#colorpalette) section.

```js
const myPalette = new ColorPicker.ColorPalette(0, 12, 10, 80);
```

### Getters & Setters

#### set value

Sets a new `instance.value` and is mostly internally used to reference the string value of the target `<input>`.

```js
const myInstance = new ColorPicker("selector");

myInstance.value = "red";
```

#### get value

Returns the `instance.value` representing the CSS valid string format of the current color.

When things get messy, you can always check your value:

```js
const myInstance = new ColorPicker("selector");

if (myInstance.value === "#ff0000") {
  console.log("this color is RED");
}
```

#### get hasNonColor

Check if the color presets include any non-color value, specifically `transparent`, `currentColor`, `inherit`, `initial` or `revert`. This is important and useful for cases where your target input must always use CSS valid string color format values that need to be compatible with SCSS/LESS/postCSS mixins, compilers will simply not be able to do `darken(revert)`.

```js
const myInstance = new ColorPicker("selector");

if (!myInstance.hasNonColor) {
  // do something about it, perhaps set another color value
  myInstance.value = "#000";
}
```

#### get hex

Returns the hexadecimal value of the current color.

```js
const myInstance = new ColorPicker("selector");

// make use of object deconstruction
const { hex } = myInstance;

console.log(`Hexadecimal ${hex}`);
```

#### get hsv

Returns the current color in `{h,s,v,a}` object format.

```js
const myInstance = new ColorPicker("selector");

// make use of object deconstruction
const { h, s, v } = myInstance.hsv;

console.log(`hsv(${h}, ${s}, ${v})`);
```

#### get hsl

Returns the current color in `{h,s,l,a}` object format.

```js
const myInstance = new ColorPicker("selector");

// make use of object deconstruction
const { h, s, l } = myInstance.hsl;

console.log(`hsl(${h}, ${s}, ${l})`);
```

#### get hwb

Returns the current color in `{h,w,b,a}` object format.

```js
const myInstance = new ColorPicker("selector");

const { h, w, b } = myInstance.hwb;

console.log(`hwb(${h}, ${w}, ${b})`);
```

#### get rgb

Returns the current color in `{r,g,b,a}` object format.

```js
const myInstance = new ColorPicker("selector");

// make use of object deconstruction
const { r, g, b } = myInstance.rgb;

console.log(`rgb(${r}, ${g}, ${b})`);
```

#### get lab

Returns the current color in `{l,a,b,alpha}` object format.

```js
const myInstance = new ColorPicker("selector");

const { l, a, b } = myInstance.lab;

console.log(`lab(${l}, ${a}, ${b})`);
```

#### get lch

Returns the current color in `{l,c,h,alpha}` object format.

```js
const myInstance = new ColorPicker("selector");

const { l, c, h } = myInstance.lch;

console.log(`lch(${l}, ${c}, ${h})`);
```

#### get oklab

Returns the current color in `{l,a,b,alpha}` object format.

```js
const myInstance = new ColorPicker("selector");

const { l, a, b } = myInstance.oklab;

console.log(`oklab(${l}, ${a}, ${b})`);
```

#### get oklch

Returns the current color in `{l,c,h,alpha}` object format.

```js
const myInstance = new ColorPicker("selector");

const { l, c, h } = myInstance.oklch;

console.log(`oklch(${l}, ${c}, ${h})`);
```

#### get brightness

Returns the current color brightness in the [0-255] range.

```js
const myInstance = new ColorPicker("selector");

if (myInstance.brightness > 120) {
  console.log("your color is above average brightness");
}
```

#### get luminance

Returns the current color luminance in the [0-1] range.

```js
const myInstance = new ColorPicker("selector");

if (myInstance.luminance > 0.3) {
  console.log("your color is mostly distinguishable from black");
}
```

#### get isDark

Checks if the current color requires a light text color by measuring the `brightness` level to be less then 120 and `alpha` (transparency) more than 33%.

```js
const myInstance = new ColorPicker("selector");

if (myInstance.isDark) {
  // do some text color toggle
}
```

#### get isValid

Checks if the target input current value is a valid color.

```js
const myInstance = new ColorPicker("selector").isValid;

// => boolean
```

#### get appearance

Returns the color appearance, usually the closest color name for the current value.

```html
<input id="myInput" value="rgb(255,0,0)" />
```

```js
const myColorAppearance = new ColorPicker("#myInput").appearance;

// => red
```

### Public Methods

The **ColorPicker** component comes with many properties and methods, most of
them are internally used, but we focus mostly on the following:

#### showPicker

Shows the `ColorPicker` dropdown.

```js
const myInstance = new ColorPicker("selector");

myInstance.showPicker();
```

#### togglePicker

Toggles the visibility of the `ColorPicker` dropdown. If the dropdown is visible, it will be hidden or shown otherwise.

```js
const myInstance = new ColorPicker("selector");

myInstance.togglePicker();
```

#### toggleMenu

Toggles the visibility of the `ColorPicker` presets menu. If the dropdown is visible, it will be hidden or shown otherwise.

```js
const myInstance = new ColorPicker("selector");

myInstance.toggleMenu();
```

#### hide

Hides any visible `ColorPicker` dropdown, either the color picker itself or the presets menu.

**Parameters**

- _focusPrevented_: `boolean` | `undefined` — when `false` or `undefined`, the picker toggle button is focused.

```js
const myInstance = new ColorPicker("selector");

myInstance.hide();
```

#### update

Any time you've changed anything within the **ColorPicker** you can also update the instance.

```js
const myInstance = new ColorPicker("selector");

// let's say we change the color
myInstance.color = new ColorPicker.Color({ r: 150, g: 0, b: 150 });

// call the update
myInstance.update();
```

#### updateColor

Updates the component after a color or a control position change, it refreshes
the appearance label, the color form inputs, the control knobs and the visual
controls. The color format values are computed once and shared by all of them.

**Parameters**

- _isPrevented_: `boolean` | `undefined` — when `true`, the component original event is prevented.

```js
const myInstance = new ColorPicker("selector");

myInstance.updateColor();
```

#### dispose

Removes **ColorPicker** from target `<input>`. When called, it removes all the additional elements generated on initialization, such as the dropdown elements and the toggle buttons, it resets the `<input>` styling and it removes the instance data.

```js
const myInstance = new ColorPicker("selector");

myInstance.dispose();
```

## ColorPicker Custom Event

Every time the value of the ColorPicker is changed, a `CustomEvent` called _colorpicker.change_ is triggered.

```ts
targetInput.addEventListener("colorpicker.change", (e) => {
  // do something with the value
  console.log(e.target.value);
});
```

## ColorPalette

The `ColorPalette` class generates evenly distributed color palettes, it is
exposed as the static `ColorPicker.ColorPalette` member.

### Constructor

```js
const myPalette = new ColorPicker.ColorPalette(hue, hueSteps, lightSteps, saturation);
```

| Parameter    | Type     | Default | Range      | Description                                   |
| ------------ | -------- | ------- | ---------- | --------------------------------------------- |
| `hue`        | `number` | `0`     | `[0, 360]` | The starting hue of the palette.              |
| `hueSteps`   | `number` | `12`    | `[5, 24]`  | The hue steps count, one column per hue.      |
| `lightSteps` | `number` | `10`    | `[5, 12]`  | The lightness steps count, one row per shade. |
| `saturation` | `number` | `100`   | `[0, 100]` | The saturation of all the palette colors.     |

The arguments are optional and positional, the accepted combinations are:

```js
// the defaults, 12 hues and 10 lightness steps
const myPalette = new ColorPicker.ColorPalette();

// hue steps and lightness steps
const myPalette = new ColorPicker.ColorPalette(24, 10);

// starting hue, hue steps and lightness steps
const myPalette = new ColorPicker.ColorPalette(120, 24, 10);

// starting hue, hue steps, lightness steps and saturation
const myPalette = new ColorPicker.ColorPalette(120, 24, 10, 80);
```

A `TypeError` is thrown when the two minimum arguments are not numbers higher
than `0`.

### Properties

| Property     | Type      | Description                                      |
| ------------ | --------- | ------------------------------------------------ |
| `hue`        | `number`  | The starting hue of the palette.                 |
| `hueSteps`   | `number`  | The hue steps count.                             |
| `lightSteps` | `number`  | The lightness steps count.                       |
| `saturation` | `number`  | The saturation of the palette colors.            |
| `colors`     | `Color[]` | The generated colors, one per hue and lightness. |

```js
const myPalette = new ColorPicker.ColorPalette(0, 12, 10, 80);

myPalette.colors.length; // => 120
myPalette.colors[0].toRgbString(); // => the first color
```

### Usage as presets

A `ColorPalette` instance can be used as the `colorPresets` option, the
presets menu lists all the generated colors.

```js
const myPicker = new ColorPicker("#myPicker", {
  colorPresets: new ColorPicker.ColorPalette(0, 12, 10, 80),
});
```

The same palette can be declared with the DATA API, the value is a JSON string:

```html
<div class="color-picker">
  <input
    type="text"
    value="#608040"
    class="color-preview"
    data-function="color-picker"
    data-color-presets='{"hue": 0, "hueSteps": 12, "lightSteps": 10, "saturation": 80}'
  />
</div>
```

### Custom palettes

The `colorPresets` option also accepts a plain list of colors, useful for a
small and hand picked set of presets.

```js
const myPicker = new ColorPicker("#myPicker", {
  colorPresets: ["#069", "#930", "#396", "#963"],
});
```
