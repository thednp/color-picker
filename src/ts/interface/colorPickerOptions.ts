import type { ColorFormats } from "@thednp/color";
import type { ColorPickerLabels } from "./colorPickerLabels";
import type { ColorPalette } from "../colorPalette";

export declare type ColorPickerOptions = {
  colorLabels: string | string[];
  componentLabels: ColorPickerLabels;
  format: ColorFormats;
  colorPresets: string | string[] | ColorPalette | false;
  colorKeywords: string | string[] | false;
};
