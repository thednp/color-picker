import Color from "@thednp/color";

/**
 * Rounds a value to a given number of decimals.
 *
 * @param value the value to round
 * @param precision the number of decimals, zero rounds to an integer
 * @returns the rounded value
 */
const roundValue = (value: number, precision: number): number =>
  precision ? Number(value.toFixed(precision)) : Color.roundPart(value);

export default roundValue;
