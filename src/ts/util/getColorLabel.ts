import Color from "@thednp/color";

import colorFormats from "./colorFormats";
import roundValue from "./roundValue";

/**
 * Returns the colour label of a color in the given color format.
 *
 * @param color the color to label
 * @param format the color format
 * @returns the colour label
 */
const getColorLabel = (color: Color, format: string): string => {
  const config = colorFormats[format];
  if (!config) return "";

  const values = config.values(color);
  const parts = config.components
    .filter((c) => c.key !== "alpha")
    .map((c) => {
      /* istanbul ignore next */
      const value = roundValue((values[c.source] ?? 0) * c.display, c.precision);
      return `${value}${c.unit || ""}`;
    });

  return `${format.toUpperCase()}: ${parts.join(", ")}`;
};

export default getColorLabel;
