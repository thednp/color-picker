import roundValue from "./roundValue";

/**
 * Returns a normalized hue in degrees, in the `[0, 360)` range.
 *
 * The color space conversions may return a hue of `360` for the colors with a
 * `0` degrees hue, the value is wrapped around to keep it in range.
 *
 * @param h the normalized hue, in the `[0, 1]` range
 * @returns the hue in degrees
 */
const getHue = (h: number): number => {
  const degrees = roundValue(h * 360, 5);
  return degrees >= 360 ? 0 : degrees;
};

export default getHue;
