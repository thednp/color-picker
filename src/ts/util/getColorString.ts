import Color from "@thednp/color";
import type { ColorFormats } from "@thednp/color";

/**
 * Returns the value of a color in the given color format.
 *
 * The hexadecimal format allows the three characters shorthand, the other
 * formats use the CSS Color 4 Module syntax.
 *
 * @param color the color to serialize
 * @param format the color format
 * @returns the serialized color value
 */
const getColorString = (color: Color, format: ColorFormats): string => {
  switch (format) {
    case "hex":
      return color.toHexString(true);
    case "hsl":
      return color.toHslCSS4String();
    case "hwb":
      return color.toHwbString();
    case "hsv": {
      const { h, s, v, a } = color.toHsv();
      const H = Color.roundPart(h * 360);
      const S = Color.roundPart(s * 100);
      const V = Color.roundPart(v * 100);
      const A = a === 1 ? "" : ` / ${Color.roundPart(a * 100)}%`;

      return `hsv(${H} ${S}% ${V}%${A})`;
    }
    case "lab":
      return color.toLabString();
    case "lch":
      return color.toLchString();
    case "oklab":
      return color.toOklabString();
    case "oklch":
      return color.toOklchString();
    case "rgb":
    default:
      return color.toRgbCSS4String();
  }
};

export default getColorString;
