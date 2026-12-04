import type { ColorValueKey } from "./colorValues";

export default interface ColorFormatComponent {
  /** DOM key, used for the input class name and element id. */
  key: string;
  /** Key of the component in the parsed color source object. */
  source?: ColorValueKey;
  /** `ColorPickerLabels` key of the component label. */
  label: string;
  /** Visible single character prefix. */
  prefix: string;
  /** Input type, defaults to `number`. */
  type?: string;
  /** Minimum input value. */
  min: number;
  /** Maximum input value. */
  max: number;
  /** Input step. */
  step: string;
  /** Divisor applied to the raw input value to get the parsed component. */
  parse: number;
  /** Multiplier applied to the parsed component to get the input value. */
  display: number;
  /** Number of decimals shown in the input value. */
  precision: number;
  /** Unit suffix used in the colour label. */
  unit?: string;
}
