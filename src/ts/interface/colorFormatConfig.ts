import Color from "@thednp/color";
import type { ColorFormatComponent } from "./colorFormatComponent";
import type { ColorValueKey, ColorValues } from "./colorValues";

/** The color components of a format, all bound to a color source key. */
export type ColorFormatComponents = (ColorFormatComponent & { source: ColorValueKey })[];

export interface ColorFormatConfig {
  /** The `format` key injected into the parsed color source object. */
  sourceFormat: string;
  /** Accessor returning the component values of a color. */
  values: (color: Color) => ColorValues;
  /** The color components of the color form, the alpha channel included. */
  components: ColorFormatComponents;
}
