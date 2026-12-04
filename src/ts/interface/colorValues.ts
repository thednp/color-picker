/**
 * The component values of a color, keyed by the component source key.
 *
 * The keys overlap between color spaces, the values are always read from the
 * accessor of the format in use.
 */
export type ColorValues = {
  r?: number;
  g?: number;
  b?: number;
  h?: number;
  s?: number;
  l?: number;
  v?: number;
  w?: number;
  c?: number;
  a?: number;
  alpha?: number;
};

/** The source key of a color component. */
export type ColorValueKey = keyof ColorValues;
