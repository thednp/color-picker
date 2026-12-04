import { createElement, ObjectAssign, setAttribute } from "@thednp/shorty";

import vHidden from "./vHidden";
import colorFormats from "./colorFormats";
import ColorFormatComponent from "../interface/colorFormatComponent";
import ColorPicker from "../index";

/** The hexadecimal value component, the only text input of the color form. */
const hexComponent: ColorFormatComponent = {
  key: "hex",
  label: "hexLabel",
  prefix: "#",
  type: "text",
  min: 0,
  max: 100,
  step: "1",
  parse: 1,
  display: 1,
  precision: 0,
};

/**
 * Returns the color form for `ColorPicker`.
 *
 * @param self the `ColorPicker` instance
 * @returns a new `<div>` element with color component `<input>`
 */
const getColorForm = (self: ColorPicker): HTMLElement => {
  const { format, id, componentLabels } = self;
  const colorForm = createElement({
    tagName: "div",
    className: `color-form ${format}`,
  }) as HTMLElement;

  const config = colorFormats[format];
  const components = format === "hex" || !config ? [hexComponent] : config.components;

  components.forEach((c: ColorFormatComponent): void => {
    const cID = `color_${format}_${c.key}_${id}`;
    const formatLabel = componentLabels[c.label];
    const cInputLabel = createElement({ tagName: "label" }) as HTMLElement;
    setAttribute(cInputLabel, "for", cID);
    cInputLabel.append(
      createElement({
        tagName: "span",
        ariaHidden: "true",
        innerText: `${c.prefix}:`,
      }) as HTMLElement,
      createElement({
        tagName: "span",
        className: vHidden,
        innerText: formatLabel,
      }) as HTMLElement,
    );
    const cInput = createElement({
      tagName: "input",
      id: cID,
      // name: cID, - prevent saving the value to a form
      type: c.type || "number",
      value: c.key === "alpha" ? "100" : "0",
      className: `color-input ${c.key}`,
      autocomplete: "off",
      spellcheck: false,
    } as Partial<HTMLInputElement>) as HTMLInputElement;

    ObjectAssign(cInput, {
      min: `${c.min}`,
      max: `${c.max}`,
      step: c.step,
    });
    colorForm.append(cInputLabel, cInput);
  });
  return colorForm;
};

export default getColorForm;
