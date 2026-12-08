## Browser Usage

### Add assets to your page

Download the [latest package](https://github.com/thednp/color-picker/archive/refs/heads/main.zip),
unpack and inspect the contents. You need to copy the `color-picker.js` and the
`color-picker.css` to your app `assets` folders as follows.

Link the required CSS in your document `<head>` tag

```html
<link href="../assets/css/color-picker.css" rel="stylesheet" />
```

The stylesheets are published in the `dist/css` folder, the plain CSS sources
are in the `src/css` folder, they are copied to `dist/css` as they are written,
with no compilation and no minification. The right-to-left variant is published
as `color-picker.rtl.css`, it imports the base stylesheet with
`@import url("./color-picker.css")`.

Link the required JS in your document `<body>` tag, though it should work in the `<head>` as well

```html
<script src="../assets/js/color-picker.js"></script>
```

The IIFE bundle exposes the `ColorPicker` global, the ESM bundle is the
`color-picker.mjs` file and it is the default export.

### Utility classes

The component adds a few single purpose utility classes to its own generated
elements, next to the semantic ones. The utilities come first in the
stylesheet, so the state rules of the component always override them.

| Utility     | Declarations                                                     |
| ----------- | ---------------------------------------------------------------- |
| `cp-plain`  | the `cursor`, `background`, `border` and `outline` button resets |
| `cp-list`   | the `margin`, `padding` and `list-style` list reset              |
| `cp-touch`  | `touch-action: none` and `user-select: none`                     |
| `cp-w-full` | `width: 100%`                                                    |

The classes you write by hand, such as `btn-appearance`, keep all their
declarations, they never rely on a utility.

### Reduced motion

The component transitions the dropdown, the appearance buttons and the
scrollable options list. The transitions live inside a
`@media (prefers-reduced-motion: no-preference)` block, they only run for
visitors who did not ask for reduced motion. The duration and the easing stay
themeable through the `--dropdown-transition`, `--btn-transition` and
`--options-transition` custom properties.

### Markup

**ColorPicker** enhances an `<input type="text">` element, the target must be
placed inside a `.color-picker` container.

```html
<label for="myPicker">Color Label</label>
<div class="color-picker">
  <input
    type="text"
    id="myPicker"
    name="myPicker"
    class="color-preview btn-appearance"
    value="#069"
  />
</div>
```

- The `color-picker` class of the container is required, the component appends the dropdowns to it;
- The `color-preview` and the `btn-appearance` class names of the input are required for the layout consistency;
- The `autocomplete="off"` and `spellcheck="false"` attributes could prove useful for both aesthetics and functionality.

### Initialize your designated targets

Initiate the function for your elements at the end of your `<body>` tag

```html
<script>
  var myPicker = new ColorPicker("input.selector");
</script>
```

The constructor accepts an element or a selector string.

```js
const myPicker = new ColorPicker(document.querySelector("#myPicker"));
```

### Initialize multiple targets

To use the DATA API, you need to provide the `data-function="color-picker"`
attribute to your target `<input>`, like so:

```html
<div class="color-picker">
  <input class="color-preview" data-function="color-picker" data-format="rgb" />
</div>
```

Then initialize all `<input>` targets that match this selector:

```js
const { init, selector } = ColorPicker;
[...document.querySelectorAll(selector)].forEach(init);
```

### Data API

All the options are available as DATA API attributes on the target `<input>`,
the attribute names are the camel case version of the option names.

| Attribute               | Type     | Description                                                                          |
| ----------------------- | -------- | ------------------------------------------------------------------------------------ |
| `data-function`         | `string` | The initialization selector, the value must be `color-picker`.                       |
| `data-format`           | `string` | The color format of the instance, see the [color formats](./USAGE.md#color-formats). |
| `data-color-labels`     | `string` | The 17 color appearance labels, comma separated.                                     |
| `data-component-labels` | `string` | The component labels, a JSON string.                                                 |
| `data-color-presets`    | `string` | The presets, a comma separated list of colors or a palette JSON string.              |
| `data-color-keywords`   | `string` | The explicit defaults, a comma separated list of keywords.                           |

```html
<div class="color-picker">
  <input
    type="text"
    value="#069"
    class="color-preview"
    data-function="color-picker"
    data-format="hex"
    data-color-presets="red,green,blue"
    data-color-keywords="transparent,initial"
  />
</div>
```

The `data-color-labels` value must match the amount (17), the order and the
meaning of the default labels, they are the
[color names](https://github.com/thednp/color-picker/blob/main/src/ts/util/colorNames.ts).

The `data-color-presets` value is either a comma separated list of colors or
the JSON representation of a [ColorPalette](./USAGE.md#colorpalette).

```html
<input
  class="color-preview"
  data-function="color-picker"
  data-color-presets='{"hue": 0, "hueSteps": 12, "lightSteps": 10, "saturation": 80}'
/>
```

The `data-component-labels` value is a JSON string, it overrides the default
labels of the generated markup.

```html
<input
  class="color-preview"
  data-function="color-picker"
  data-component-labels='{"pickerLabel": "Custom Colour Picker", "valueLabel": "Value"}'
/>
```

### Events

Every time the value of the ColorPicker is changed, a `CustomEvent` called
_colorpicker.change_ is triggered on the target `<input>`.

```js
const input = document.querySelector("#myPicker");

input.addEventListener("colorpicker.change", (e) => {
  console.log(e.target.value);
});
```

Check the [demo](https://thednp.github.io/color-picker/) for more markup
examples.
