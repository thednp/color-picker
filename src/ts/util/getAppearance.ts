import Color from "@thednp/color";
import type { ColorFormats, HSLA, HSVA } from "@thednp/color";

import type ColorNames from "../interface/ColorNames";
import getHue from "./getHue";

const { roundPart } = Color;

/**
 * Returns the colour appearance, usually the closest colour name for the given
 * colour components.
 *
 * The HSV and the HSL components are passed in, the colour conversions are
 * expensive and the components are needed by the caller anyway.
 *
 * @param colorLabels the translated colour names
 * @param hsv the HSV components of the colour
 * @param hsl the HSL components of the colour
 * @param format the current colour format
 * @returns the colour appearance
 */
const getAppearance = (
  colorLabels: ColorNames,
  hsv: HSVA,
  hsl: HSLA,
  format: ColorFormats,
): string => {
  const hue = roundPart(getHue(hsl.h));
  const saturationSource = format === "hsl" ? hsl.s : hsv.s;
  const saturation = roundPart(saturationSource * 100);
  const lightness = roundPart(hsl.l * 100);
  const hsvl = hsv.v * 100;

  let colorName = "black";

  // determine color appearance
  /* istanbul ignore else */
  if (lightness === 100 && saturation === 0) {
    colorName = colorLabels.white;
  } else if (lightness === 0) {
    colorName = colorLabels.black;
  } else if (saturation === 0) {
    colorName = colorLabels.grey;
  } else if (hue < 15 || hue >= 345) {
    colorName = colorLabels.red;
  } else if (hue >= 15 && hue < 45) {
    colorName = hsvl > 80 && saturation > 80 ? colorLabels.orange : colorLabels.brown;
  } else if (hue >= 45 && hue < 75) {
    const isGold = hue > 46 && hue < 54 && hsvl < 80 && saturation > 90;
    const isOlive = hue >= 54 && hue < 75 && hsvl < 80;
    colorName = isGold ? colorLabels.gold : colorLabels.yellow;
    colorName = isOlive ? colorLabels.olive : colorName;
  } else if (hue >= 75 && hue < 155) {
    colorName = hsvl < 68 ? colorLabels.green : colorLabels.lime;
  } else if (hue >= 155 && hue < 175) {
    colorName = colorLabels.teal;
  } else if (hue >= 175 && hue < 195) {
    colorName = colorLabels.cyan;
  } else if (hue >= 195 && hue < 255) {
    colorName = colorLabels.blue;
  } else if (hue >= 255 && hue < 270) {
    colorName = colorLabels.violet;
  } else if (hue >= 270 && hue < 295) {
    colorName = colorLabels.magenta;
  } else if (hue >= 295 && hue < 345) {
    colorName = colorLabels.pink;
  }
  return colorName;
};

export default getAppearance;
