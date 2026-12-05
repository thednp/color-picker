import type ColorFormatConfig from "../interface/colorFormatConfig";
import type { ColorValues } from "../interface/colorValues";
import roundValue from "./roundValue";

/**
 * Returns the colour label of a color in the given color format.
 *
 * The component values are passed in, they are computed by the caller and
 * shared with the colour form inputs.
 *
 * @param format the color format
 * @param config the color format configuration
 * @param values the color component values
 * @returns the colour label
 */
const getColorLabel = (
  format: string,
  config: ColorFormatConfig | undefined,
  values: ColorValues | undefined,
): string => {
  if (!config || !values) return "";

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
