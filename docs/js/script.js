/**
 * The ColorPicker demo script.
 *
 * It sets up the color spaces showcase, where all the pickers are linked and
 * share the same color, then it wires the regular input examples.
 */

/* global bootstrapColors, materialColors, tailwindColors */

const { ColorPicker } = window;

const query = (selector) => document.querySelector(selector);
const queryAll = (selector) => [...document.querySelectorAll(selector)];

/** The color spaces showcased by the demo. */
const SPACES = ["hex", "rgb", "hsl", "hwb", "hsv", "lab", "lch", "oklab", "oklch"];

// Basic usage
// ===========
const usagePicker = query("#usagePicker");
const usageInstance = new ColorPicker(usagePicker);

// Regular input examples
// =====================
const picker31 = query("#picker31");
const picker0 = query("#picker0");
const picker1 = query("#picker1");
const picker2 = query("#picker2");
const picker3 = query("#picker3");

const picker31Instance = new ColorPicker(picker31, {
  colorKeywords: ["initial", "revert", "inherit"],
});

const picker1Instance = new ColorPicker(picker1, {
  colorPresets: bootstrapColors,
  colorKeywords: ["initial", "revert", "inherit"],
});

const picker2Instance = new ColorPicker(picker2, {
  format: "hwb",
  colorPresets: tailwindColors,
  colorKeywords: "#c2400de6:default,#0d8fc2e6:complementary",
  componentLabels: {
    pickerLabel: "Panel de culori",
    appearanceLabel: "Aparența vizuală",
    valueLabel: "Valoarea actuală",
    toggleLabel: "Selectează culoare",
    presetsLabel: "Culori prestabilite",
    defaultsLabel: "Valori implicite",
    alphaLabel: "Alfa",
    hexLabel: "Hexazecimal",
    whitenessLabel: "Alb",
    blacknessLabel: "Negru",
    hueLabel: "Nuanță",
    saturationLabel: "Saturație",
    lightnessLabel: "Luminozitate",
    redLabel: "Roșu",
    greenLabel: "Verde",
    blueLabel: "Albastru",
  },
  colorLabels:
    "alb, negru, gri, roșu, portocaliu, maro, auriu, măsliniu, galben, lămâi, verde, albastru verzui, aqua, albastru, violet, magenta, roz",
});

const picker3Instance = new ColorPicker(picker3, {
  colorPresets: materialColors,
  colorKeywords: ["transparent", "currentColor"],
});

// initialize the DATA API pickers
queryAll(ColorPicker.selector).forEach(ColorPicker.init);

// Color spaces showcase
// =====================
/** All the color space pickers, linked to the same color. */
const spacePickers = SPACES.map((format) => {
  const input = query(`[data-space-input="${format}"]`);
  return { format, input, instance: input ? ColorPicker.getInstance(input) : null };
}).filter((space) => space.instance);

/** Shares the color of the source picker with all the other color spaces. */
const syncSpaces = (source) => {
  spacePickers.forEach(({ instance }) => {
    if (!instance || instance === source) return;
    instance.color = source.color.clone();
    instance.update();
  });
};

// copy the color values to the clipboard
queryAll("[data-space-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const format = button.getAttribute("data-space-copy");
    const space = spacePickers.find((x) => x.format === format);
    if (!space) return;

    try {
      await navigator.clipboard.writeText(space.instance.value);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Failed";
    }

    setTimeout(() => {
      button.textContent = "Copy";
    }, 1500);
  });
});

// Favicon
// =======
const favicon = query("#favicon");

/** Paints the favicon with the given color. */
const updateFavicon = (color) => {
  const favColor = color.toRgbCSS4String();
  favicon.setAttribute(
    "href",
    `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="${favColor}"><path d="M0 32a32 32 0 1 0 64 0a32 32 0 1 0 -64 0M21.83 47.18v-30.3q0 -4.65 2.66 -6.79T33 7.96c2.78 -0.15 5.55 0.42 8.04 1.67c0.23 0.13 0.45 0.28 0.66 0.43q2.85 2.1 2.85 6.9v9.97l-6.37 0.82v-9.22q0 -2.55 -0.98 -3.94t-4.05 -1.39q-2.93 0 -3.86 1.46t-0.94 3.79v27.23q0 1.95 1.05 3.23t3.75 1.27q2.77 0 3.9 -1.27t1.13 -3.23v-8.7l6.38 -0.75v10.95q0 3.98 -2.92 6.15t-8.4 2.17c-2.79 0.17 -5.57 -0.45 -8.03 -1.79C25.01 53.6 24.82 53.47 24.64 53.33q-2.81 -2.17 -2.81 -6.15z"></path></svg>`,
  );
};

// Change events
// =============
let changed = 0;

queryAll("input")
  .map((input) => ColorPicker.getInstance(input))
  .filter(Boolean)
  .forEach((cp) => {
    const { input } = cp;

    input.addEventListener("colorpicker.change", (e) => {
      const { target } = e;
      const { color } = cp;

      // keep the color spaces in sync
      if (spacePickers.some((space) => space.instance === cp)) {
        syncSpaces(cp);
      }

      // create a colour tetrad with the other pickers in the line
      if (target === picker0) {
        const { h, s, l, a } = cp.hsl;
        [picker1, picker2, picker3].forEach((p, i) => {
          const pickerInstance = ColorPicker.getInstance(p);
          const { r, g, b, a: al } = new ColorPicker.Color({
            h: h * 360,
            s: s * 100,
            l: l * 100,
            a,
          }).spin((i + 1) * 90);
          Object.assign(pickerInstance.color, { r, g, b, a: al });

          pickerInstance.update();
        });
      }

      if (target === picker3 && !changed) {
        changed = 1;
        console.log(
          `The "colorpicker.change" event has fired for <input id="picker3"> with new value: ${target.value}\nThis listener is set to fire *only* once for performance reasons.`,
        );
      }

      updateFavicon(color);
    });
  });

// Right To Left switch
// ====================
const styles = query("#styles");
const rtlSwitch = query("#rtlSwitch");
const html = document.documentElement;

rtlSwitch.addEventListener("click", (e) => {
  e.preventDefault();
  const isRTL = html.dir === "rtl";
  const href = styles.getAttribute("href");
  const href1 = isRTL ? href.replace(/\.rtl(\.\w+)$/, "$1") : href.replace(/(\.\w+)$/, ".rtl$1");
  rtlSwitch.innerText = isRTL ? "RTL" : "LTR";
  styles.setAttribute("href", href1);
  html.setAttribute("dir", isRTL ? "" : "rtl");
});

// Color scheme switch
// ===================
// The component follows the `prefers-color-scheme` media query, setting the
// `color-scheme` property on the root flips the used scheme for the document.
const schemeSwitch = query("#schemeSwitch");

/** Renders the switch label for the given scheme. */
const setSchemeLabel = (dark) => {
  schemeSwitch.innerText = dark ? "Light" : "Dark";
  schemeSwitch.setAttribute("aria-pressed", String(dark));
};

setSchemeLabel(matchMedia("(prefers-color-scheme: dark)").matches);

// the component theme follows the `prefers-color-scheme` media query, which
// cannot be flipped at runtime, so the switcher toggles override classes on
// the root, they outrank the media query for both the page and the pickers
let isDarkScheme = matchMedia("(prefers-color-scheme: dark)").matches;

const setDemoScheme = (dark) => {
  html.classList.toggle("demo-dark", dark);
  html.classList.toggle("demo-light", !dark);
  setSchemeLabel(dark);
};

setDemoScheme(isDarkScheme);

schemeSwitch.addEventListener("click", (e) => {
  e.preventDefault();
  isDarkScheme = !isDarkScheme;
  setDemoScheme(isDarkScheme);
});
