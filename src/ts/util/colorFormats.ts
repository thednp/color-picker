import Color from "@thednp/color";

import ColorFormatConfig, { ColorFormatComponents } from "../interface/colorFormatConfig";
import ColorFormatComponent from "../interface/colorFormatComponent";
import type { ColorValueKey } from "../interface/colorValues";

/**
 * The alpha channel component, shared by all the numeric color formats.
 *
 * The input holds a percentage, the color source object holds a `[0, 1]` value.
 */
const alphaComponent: ColorFormatComponent & { source: ColorValueKey } = {
  key: "alpha",
  source: "alpha",
  label: "alphaLabel",
  prefix: "A",
  min: 0,
  max: 100,
  step: "1",
  parse: 100,
  display: 100,
  precision: 0,
};

/**
 * Appends the alpha channel component to the color components of a format.
 *
 * The `RGB`, `HSL`, `HWB` and `HSV` color spaces use the `a` key for the alpha
 * channel, the CSS Color 4 ones use the `alpha` key.
 *
 * @param components the color components of the format
 * @param source the alpha channel key of the color source object
 * @returns the color components with the alpha channel appended
 */
const withAlpha = (
  components: ColorFormatComponents,
  source: ColorValueKey = "alpha",
): ColorFormatComponents => [...components, { ...alphaComponent, source }];

/**
 * The configuration of every numeric color format supported by `ColorPicker`.
 *
 * The component values are read in the native units of the color space, so the
 * parsed color source object is passed to `Color` without any normalization.
 */
const colorFormats: Record<string, ColorFormatConfig> = {
  rgb: {
    sourceFormat: "rgb",
    values: (color: Color) => color.toRgb(),
    components: withAlpha(
      [
        {
          key: "red",
          source: "r",
          label: "redLabel",
          prefix: "R",
          min: 0,
          max: 255,
          step: "1",
          parse: 1,
          display: 1,
          precision: 0,
        },
        {
          key: "green",
          source: "g",
          label: "greenLabel",
          prefix: "G",
          min: 0,
          max: 255,
          step: "1",
          parse: 1,
          display: 1,
          precision: 0,
        },
        {
          key: "blue",
          source: "b",
          label: "blueLabel",
          prefix: "B",
          min: 0,
          max: 255,
          step: "1",
          parse: 1,
          display: 1,
          precision: 0,
        },
      ],
      "a",
    ),
  },
  hsl: {
    sourceFormat: "hsl",
    values: (color: Color) => color.toHsl(),
    components: withAlpha(
      [
        {
          key: "hue",
          source: "h",
          label: "hueLabel",
          prefix: "H",
          min: 0,
          max: 360,
          step: "1",
          parse: 1,
          display: 360,
          precision: 0,
          unit: "°",
        },
        {
          key: "saturation",
          source: "s",
          label: "saturationLabel",
          prefix: "S",
          min: 0,
          max: 100,
          step: "1",
          parse: 1,
          display: 100,
          precision: 0,
          unit: "%",
        },
        {
          key: "lightness",
          source: "l",
          label: "lightnessLabel",
          prefix: "L",
          min: 0,
          max: 100,
          step: "1",
          parse: 1,
          display: 100,
          precision: 0,
          unit: "%",
        },
      ],
      "a",
    ),
  },
  hwb: {
    sourceFormat: "hwb",
    values: (color: Color) => color.toHwb(),
    components: withAlpha(
      [
        {
          key: "hue",
          source: "h",
          label: "hueLabel",
          prefix: "H",
          min: 0,
          max: 360,
          step: "1",
          parse: 1,
          display: 360,
          precision: 0,
          unit: "°",
        },
        {
          key: "whiteness",
          source: "w",
          label: "whitenessLabel",
          prefix: "W",
          min: 0,
          max: 100,
          step: "1",
          parse: 1,
          display: 100,
          precision: 0,
          unit: "%",
        },
        {
          key: "blackness",
          source: "b",
          label: "blacknessLabel",
          prefix: "B",
          min: 0,
          max: 100,
          step: "1",
          parse: 1,
          display: 100,
          precision: 0,
          unit: "%",
        },
      ],
      "a",
    ),
  },
  hsv: {
    sourceFormat: "hsv",
    values: (color: Color) => color.toHsv(),
    components: withAlpha(
      [
        {
          key: "hue",
          source: "h",
          label: "hueLabel",
          prefix: "H",
          min: 0,
          max: 360,
          step: "1",
          parse: 1,
          display: 360,
          precision: 0,
          unit: "°",
        },
        {
          key: "saturation",
          source: "s",
          label: "saturationLabel",
          prefix: "S",
          min: 0,
          max: 100,
          step: "1",
          parse: 1,
          display: 100,
          precision: 0,
          unit: "%",
        },
        {
          key: "brightness",
          source: "v",
          label: "brightnessLabel",
          prefix: "V",
          min: 0,
          max: 100,
          step: "1",
          parse: 1,
          display: 100,
          precision: 0,
          unit: "%",
        },
      ],
      "a",
    ),
  },
  lab: {
    sourceFormat: "lab",
    values: (color: Color) => color.toLab(),
    components: withAlpha([
      {
        key: "lightness",
        source: "l",
        label: "lightnessLabel",
        prefix: "L",
        min: 0,
        max: 100,
        step: "0.1",
        parse: 1,
        display: 1,
        precision: 2,
      },
      {
        key: "a",
        source: "a",
        label: "aLabel",
        prefix: "A",
        min: -125,
        max: 125,
        step: "0.1",
        parse: 1,
        display: 1,
        precision: 2,
      },
      {
        key: "b",
        source: "b",
        label: "bLabel",
        prefix: "B",
        min: -125,
        max: 125,
        step: "0.1",
        parse: 1,
        display: 1,
        precision: 2,
      },
    ]),
  },
  lch: {
    sourceFormat: "lch",
    values: (color: Color) => color.toLch(),
    components: withAlpha([
      {
        key: "lightness",
        source: "l",
        label: "lightnessLabel",
        prefix: "L",
        min: 0,
        max: 100,
        step: "0.1",
        parse: 1,
        display: 1,
        precision: 2,
      },
      {
        key: "chroma",
        source: "c",
        label: "chromaLabel",
        prefix: "C",
        min: 0,
        max: 150,
        step: "0.1",
        parse: 1,
        display: 1,
        precision: 2,
      },
      {
        key: "hue",
        source: "h",
        label: "hueLabel",
        prefix: "H",
        min: 0,
        max: 360,
        step: "0.1",
        parse: 1,
        display: 1,
        precision: 2,
        unit: "°",
      },
    ]),
  },
  oklab: {
    sourceFormat: "oklab",
    values: (color: Color) => color.toOklab(),
    components: withAlpha([
      {
        key: "lightness",
        source: "l",
        label: "lightnessLabel",
        prefix: "L",
        min: 0,
        max: 1,
        step: "0.01",
        parse: 1,
        display: 1,
        precision: 4,
      },
      {
        key: "a",
        source: "a",
        label: "aLabel",
        prefix: "A",
        min: -0.4,
        max: 0.4,
        step: "0.01",
        parse: 1,
        display: 1,
        precision: 4,
      },
      {
        key: "b",
        source: "b",
        label: "bLabel",
        prefix: "B",
        min: -0.4,
        max: 0.4,
        step: "0.01",
        parse: 1,
        display: 1,
        precision: 4,
      },
    ]),
  },
  oklch: {
    sourceFormat: "oklch",
    values: (color: Color) => color.toOklch(),
    components: withAlpha([
      {
        key: "lightness",
        source: "l",
        label: "lightnessLabel",
        prefix: "L",
        min: 0,
        max: 1,
        step: "0.01",
        parse: 1,
        display: 1,
        precision: 4,
      },
      {
        key: "chroma",
        source: "c",
        label: "chromaLabel",
        prefix: "C",
        min: 0,
        max: 0.4,
        step: "0.01",
        parse: 1,
        display: 1,
        precision: 4,
      },
      {
        key: "hue",
        source: "h",
        label: "hueLabel",
        prefix: "H",
        min: 0,
        max: 360,
        step: "0.01",
        parse: 1,
        display: 1,
        precision: 2,
        unit: "°",
      },
    ]),
  },
};

export default colorFormats;
