// node_modules/.pnpm/@thednp+shorty@2.1.2/node_modules/@thednp/shorty/dist/index.mjs
/**
* A global namespace for aria-description.
*/
const ariaDescription = "aria-description";
/**
* A global namespace for aria-expanded.
*/
const ariaExpanded = "aria-expanded";
/**
* A global namespace for aria-hidden.
*/
const ariaHidden = "aria-hidden";
/**
* A global namespace for aria-selected.
*/
const ariaSelected = "aria-selected";
/**
* A global namespace for aria-valuenow.
*/
const ariaValueNow = "aria-valuenow";
/**
* A global namespace for aria-valuetext.
*/
const ariaValueText = "aria-valuetext";
/**
* A global namespace for `change` event.
*/
const changeEvent = "change";
/**
* A global namespace for `focusin` event.
*/
const focusinEvent = "focusin";
/**
* A global namespace for `focusout` event.
*/
const focusoutEvent = "focusout";
/**
* A global namespace for `keydown` event.
*/
const keydownEvent = "keydown";
/**
* A global namespace for `keyup` event.
*/
const keyupEvent = "keyup";
[["mouseover", "mouseout"], ["mouseenter", "mouseleave"]][Number("onmouseleave" in document)];
/**
* A global namespace for `click` event.
*/
const mouseclickEvent = "click";
/**
* A global namespace for `pointerdown` event.
*/
const pointerdownEvent = "pointerdown";
/**
* A global namespace for `pointermove` event.
*/
const pointermoveEvent = "pointermove";
/**
* A global namespace for `pointerup` event.
*/
const pointerupEvent = "pointerup";
/**
* A global namespace for `resize` event.
*/
const resizeEvent = "resize";
/**
* A global namespace for `scroll` event.
*/
const scrollEvent = "scroll";
/**
* A global namespace for the `tabindex` attribute.
*/
const tabindex = "tabindex";
/**
* A global namespace for 'transitionDuration' string.
*/
const transitionDuration = "transitionDuration";
/**
* A global namespace for `transitionProperty` string for modern browsers.
*/
const transitionProperty = "transitionProperty";
const { userAgent: userAgentString } = navigator;
navigator.userAgentData;
/**
* Adds an event listener to an `EventTarget` object.
*
* @param element the target object
* @param eventName the event name
* @param listener the event listener
* @param options the event listener options
*/
const on = (element, eventName, listener, options) => {
	element.addEventListener(eventName, listener, options);
};
/**
* Removes an event listener from an `EventTarget` object.
*
* @param element the target object
* @param eventName the event name
* @param listener the event listener
* @param options the event listener options
*/
const off = (element, eventName, listener, options) => {
	element.removeEventListener(eventName, listener, options);
};
"ontouchstart" in window, "msMaxTouchPoints" in navigator;
/**
* Shortcut for `Element.getAttribute()` method.
*
* @param element target element
* @param att attribute name
* @returns attribute value
*/
const getAttribute = (element, att) => element.getAttribute(att);
/**
* Shortcut for `Element.removeAttribute()` method.
*
* @param element target element
* @param att attribute name
*/
const removeAttribute = (element, att) => element.removeAttribute(att);
/**
* Shortcut for `Element.setAttribute()` method.
*
* @param element target element
* @param att attribute name
* @param value attribute value
*/
const setAttribute = (element, att, value) => element.setAttribute(att, value);
/**
* Adds one or more CSS classes to `Element.classList`.
*
* @param element target element
* @param classNAME class name(s) to add
*/
const addClass = (element, ...classNAME) => {
	element.classList.add(...classNAME);
};
/**
* Checks if an element has a given CSS class.
*
* @param element target element
* @param classNAME class name to check
* @returns the query result
*/
const hasClass = (element, classNAME) => element.classList.contains(classNAME);
/**
* Removes one or more CSS classes from `Element.classList`.
*
* @param element target element
* @param classNAME class name(s) to remove
*/
const removeClass = (element, ...classNAME) => {
	element.classList.remove(...classNAME);
};
document.body;
document.documentElement;
document.head;
/**
* Shortcut for `Object.assign()` static method.
*
* @param obj a target object
* @param source source object(s)
* @see https://github.com/devinrhode2/ObjectTyped/blob/master/src/index.ts
*/
const ObjectAssign = (obj, ...source) => Object.assign(obj, ...source);
/**
* Shortcut for `Object.entries()` static method.
*
* @see https://github.com/devinrhode2/ObjectTyped/blob/master/src/index.ts
*
* @param obj a target object
* @returns the entries of an object in an array format [key, value][]
*/
const ObjectEntries = (obj) => Object.entries(obj);
/**
* Shortcut for `Object.fromEntries()` static method.
*
* @see https://github.com/devinrhode2/ObjectTyped/blob/master/src/index.ts
*
* @param entries a target entries object
* @returns a new Object created from the specified entries in array format [key, value][]
*/
const ObjectFromEntries = (entries) => Object.fromEntries(entries);
/**
* Checks if a value is an `Object`.
*
* @param obj the target object
* @returns the query result
*/
const isObject = (obj) => obj !== null && obj !== void 0 && typeof obj === "object";
/**
* Transforms a string to camel case.
*
* @param input source string
* @returns the camel case string
*/
const camelCase = (input) => input?.trim().replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => index === 0 ? word.toLowerCase() : word.toUpperCase()).replace(/\s+/g, "");
/**
* Shortcut for `typeof SOMETHING === "string"`.
*
* @param str input value
* @returns the query result
*/
const isString = (str) => typeof str === "string";
/**
* Checks if an object is a `Node`.
*
* @see https://dom.spec.whatwg.org/#node
*
* @param node the target object
* @returns the query result
*
* ```
* ELEMENT_NODE = 1;
* ATTRIBUTE_NODE = 2;
* TEXT_NODE = 3;
* CDATA_SECTION_NODE = 4;
* ENTITY_REFERENCE_NODE = 5; // legacy
* ENTITY_NODE = 6; // legacy
* PROCESSING_INSTRUCTION_NODE = 7;
* COMMENT_NODE = 8;
* DOCUMENT_NODE = 9;
* DOCUMENT_TYPE_NODE = 10;
* DOCUMENT_FRAGMENT_NODE = 11;
* ```
*/
const isNode = (node) => {
	if (!isObject(node)) return false;
	const { nodeType } = node;
	return typeof nodeType === "number" && nodeType >= 1 && nodeType <= 11;
};
/**
* Checks if a target object is `Window`.
*
* @param obj the target object
* @returns the query result
*/
const isWindow = (obj) => isObject(obj) && obj.constructor.name === "Window";
/**
* Checks if an object is a `Document`.
*
* @see https://dom.spec.whatwg.org/#node
*
* @param obj the target object
* @returns the query result
*/
const isDocument = (obj) => isNode(obj) && obj.nodeType === 9;
/**
* Returns the `document` or the `#document` element.
*
* @see https://github.com/floating-ui/floating-ui
*
* @param node the reference node
* @returns the parent document of the given node
*/
const getDocument = (node) => {
	if (isDocument(node)) return node;
	if (isNode(node)) return node.ownerDocument;
	if (isWindow(node)) return node.document;
	return globalThis.document;
};
/**
* Shortcut for `document.createElement` method
* which allows you to create a new `HTMLElement` for a given `tagName`
* or based on an object with specific non-readonly attributes with string values:
* `id`, `className`, `textContent`, `style`, etc.
* If no compatible parameter value is provided, it returns `undefined`.
*
* @see https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement
*
* @param param `tagName` or object
* @returns a new `HTMLElement`
*/
const createElement = (param) => {
	if (!param) return void 0;
	if (isString(param)) return getDocument().createElement(param);
	const { tagName } = param;
	const newElement = createElement(tagName);
	if (!newElement) return void 0;
	const attr = { ...param };
	delete attr.tagName;
	return ObjectAssign(newElement, attr);
};
/**
* Shortcut for `document.createElementNS` method
* which allows you to create a new `Element` for a given `tagName`
* or based on an object with specific non-readonly attributes with string values:
* `id`, `className`, `textContent`, `style`, etc.
* Note: some elements resulted from this function call may not be compatible with
* some attributes.
*
* @see https://developer.mozilla.org/en-US/docs/Web/API/Document/createElementNS
*
* @param ns `namespaceURI` to associate with the new `Element`
* @param param `tagName` or object
* @returns a new `Element`
*/
const createElementNS = (ns, param) => {
	if (!ns || !param) return void 0;
	if (isString(param)) return getDocument().createElementNS(ns, param);
	const { tagName } = param;
	const newElement = createElementNS(ns, tagName);
	if (!newElement) return void 0;
	const attr = { ...param };
	delete attr.tagName;
	return ObjectAssign(newElement, attr);
};
/**
* Checks if an object is an `Element`.
*
* @param element the target object
* @returns the query result
*/
const isElement = (element) => isNode(element) && element.nodeType === 1;
/** Internal store for component instances, grouped by component name. */
const componentData = /* @__PURE__ */ new Map();
/**
* A store for web component instances.
*
* @see https://github.com/thednp/bootstrap.native/blob/master/src/components/base-component.js
*/
const Data = {
	data: componentData,
	/**
	* Sets web components data.
	*
	* @param element target element
	* @param component the component's name or a unique key
	* @param instance the component instance
	*/
	set: (element, component, instance) => {
		if (!isElement(element)) return;
		let instanceMap = componentData.get(component);
		if (!instanceMap) {
			instanceMap = /* @__PURE__ */ new Map();
			componentData.set(component, instanceMap);
		}
		instanceMap.set(element, instance);
	},
	/**
	* Returns all instances for specified component.
	*
	* @param component the component's name or a unique key
	* @returns all the component instances
	*/
	getAllFor: (component) => {
		return componentData.get(component) || null;
	},
	/**
	* Returns the instance associated with the target.
	*
	* @param element target element
	* @param component the component's name or a unique key
	* @returns the instance
	*/
	get: (element, component) => {
		if (!isElement(element) || !component) return null;
		const instanceMap = Data.getAllFor(component);
		return element && instanceMap && instanceMap.get(element) || null;
	},
	/**
	* Removes web components data.
	*
	* @param element target element
	* @param component the component's name or a unique key
	*/
	remove: (element, component) => {
		const instanceMap = Data.getAllFor(component);
		if (!instanceMap || !isElement(element)) return;
		instanceMap.delete(element);
		if (instanceMap.size === 0) componentData.delete(component);
	}
};
/**
* Shortcut for the `Element.dispatchEvent(Event)` method.
*
* @param element the target object
* @param event the `Event` object
* @returns the query result
*/
const dispatchEvent = (element, event) => element.dispatchEvent(event);
/** Cache of normalized CSS property names. */
const propertyCache = /* @__PURE__ */ new Map();
/**
* Normalizes a CSS property name to its computed style key.
*
* @param property the css property
* @returns the normalized css property name
*/
const toCSSProperty = (property) => {
	const cached = propertyCache.get(property);
	if (cached !== void 0) return cached;
	const cssProperty = property.replace("webkit", "Webkit").replace(/([A-Z])/g, "-$1").toLowerCase();
	propertyCache.set(property, cssProperty);
	return cssProperty;
};
/**
* Shortcut for `window.getComputedStyle(element).propertyName` static method.
* The utility also works with prefixed properties like `"-webkit-transition"`
* and CSS variables like `--bs-transition` via
* `CSSStyleDeclaration.getPropertyValue()`.
*
* If `element` parameter is not an `Element`, `getComputedStyle` throws a
* `ReferenceError`.
*
* @param element target `Element`
* @param property the css property
* @param pseudoElt pseudo-elements
* @returns the css property value
*/
const getElementStyle = (element, property, pseudoElt) => getComputedStyle(element, pseudoElt).getPropertyValue(toCSSProperty(property));
/** Multipliers that normalize a CSS time unit to milliseconds. */
const timeScales = [1e3, 1];
/**
* Utility to get the computed `transitionDuration`
* from Element in milliseconds.
*
* @param element target
* @returns the `transitionDuration` value in milliseconds
*/
const getElementTransitionDuration = (element) => {
	const propertyValue = getElementStyle(element, transitionProperty);
	const durationValue = getElementStyle(element, transitionDuration);
	const durationScale = timeScales[Number(durationValue.includes("ms"))];
	return (propertyValue && propertyValue !== "none" ? parseFloat(durationValue) * durationScale : 0) || 0;
};
/**
* Shortcut for `HTMLOrSVGElement.focus()` method.
*
* @param element is the target
* @param options allows to pass additional options such as `preventScroll: boolean`
*/
const focus = (element, options) => element.focus(options);
/**
* An alias for `Data.get()` that returns the component instance
* stored for a target element.
*
* @param target the target element
* @param component the component name or key
* @returns the stored instance or `null`
*/
const getInstance = (target, component) => Data.get(target, component);
/**
* Normalizes a component option value into a `boolean`, `number`, `string`,
* function, or `null`.
*
* @param value the input value
* @returns the normalized value
*/
const normalizeValue = (value) => {
	if (value === true || value === "true") return true;
	if (value === false || value === "false") return false;
	if (value === null || value === "" || value === void 0 || value === "null") return null;
	const numericValue = +value;
	if (!Number.isNaN(numericValue)) return numericValue;
	return value;
};
/**
* Utility to normalize component options.
*
* @param element target
* @param defaultOps component default options
* @param inputOps component instance options
* @param ns component namespace
* @returns normalized component options object
*/
const normalizeOptions = (element, defaultOps, inputOps, ns) => {
	if (!isElement(element)) return defaultOps;
	const INPUT = { ...inputOps };
	const data = element.dataset;
	const normalOps = { ...defaultOps };
	const dataOps = {};
	const title = "title";
	ObjectEntries(data).forEach(([k, v]) => {
		const key = ns && typeof k === "string" && k.includes(ns) ? camelCase(k.replace(ns, "")) : camelCase(k);
		dataOps[key] = normalizeValue(v);
	});
	ObjectEntries(INPUT).forEach(([k, v]) => {
		INPUT[k] = normalizeValue(v);
	});
	ObjectEntries(defaultOps).forEach(([k, v]) => {
		if (k in INPUT) normalOps[k] = INPUT[k];
		else if (k in dataOps) normalOps[k] = dataOps[k];
		else normalOps[k] = k === title ? getAttribute(element, title) : v;
	});
	return normalOps;
};
/**
* Utility to force re-paint of an `HTMLElement` target.
*
* @param element is the target
* @returns the `Element.offsetHeight` value
*/
const reflow = (element) => element.offsetHeight;
/**
* Shortcut for multiple uses of `HTMLElement.style.propertyName` method.
*
* @param element target element
* @param styles attribute value
*/
const setElementStyle = (element, styles) => {
	ObjectEntries(styles).forEach(([key, value]) => {
		const styleKey = key;
		if (value && styleKey.includes("--")) element.style.setProperty(styleKey, value);
		else {
			const propObject = {};
			propObject[key] = value;
			ObjectAssign(element.style, propObject);
		}
	});
};
/**
* Checks if an element is a `Map`.
*
* @param obj the target object
* @returns the query result
*/
const isMap = (obj) => isObject(obj) && obj.constructor.name === "Map";
/**
* Shortcut for `String.toUpperCase()`.
*
* @param source input string
* @returns uppercase output string
*/
const toUpperCase = (source) => source.toUpperCase();
/**
* Checks if an element is an `HTMLElement`.
*
* @see https://dom.spec.whatwg.org/#node
*
* @param element the target object
* @returns the query result
*/
const isHTMLElement = (element) => isElement(element) && "offsetWidth" in element;
/**
* Returns the bounding client rect of a target `Element`.
*
* @see https://github.com/floating-ui/floating-ui
*
* @param element event.target
* @param includeScale when *true*, the target scale is also computed
* @returns the bounding client rect object
*/
const getBoundingClientRect = (element, includeScale) => {
	const { width, height, top, right, bottom, left } = element.getBoundingClientRect();
	let scaleX = 1;
	let scaleY = 1;
	if (includeScale && isHTMLElement(element)) {
		const { offsetWidth, offsetHeight } = element;
		scaleX = offsetWidth > 0 ? Math.round(width) / offsetWidth : 1;
		scaleY = offsetHeight > 0 ? Math.round(height) / offsetHeight : 1;
	}
	return {
		width: width / scaleX,
		height: height / scaleY,
		top: top / scaleY,
		right: right / scaleX,
		bottom: bottom / scaleY,
		left: left / scaleX,
		x: left / scaleX,
		y: top / scaleY
	};
};
/**
* Returns the `document.documentElement` or the `<HTML>` element.
*
* @param node the reference node
* @returns the parent `<HTML>` of the node's parent document
*/
const getDocumentElement = (node) => getDocument(node).documentElement;
/**
* Returns the `Window` object of a target node.
*
* @see https://github.com/floating-ui/floating-ui
*
* @param node target node
* @returns the `Window` object
*/
const getWindow = (node) => {
	if (!node) return window;
	if (isDocument(node)) return node.defaultView;
	if (isNode(node)) return node?.ownerDocument?.defaultView;
	return node;
};
let elementUID = 0;
let elementMapUID = 0;
const elementIDMap = /* @__PURE__ */ new Map();
/**
* Returns a unique identifier for popover, tooltip, scrollspy.
*
* @param element target element
* @param key optional identifier key
* @returns an existing or new unique ID
*/
const getUID = (element, key) => {
	let result = key ? elementUID : elementMapUID;
	if (key) {
		const elID = getUID(element);
		const elMap = elementIDMap.get(elID) || /* @__PURE__ */ new Map();
		if (!elementIDMap.has(elID)) elementIDMap.set(elID, elMap);
		if (isMap(elMap) && !elMap.has(key)) {
			elMap.set(key, result);
			elementUID += 1;
		} else result = elMap.get(key);
	} else {
		const elkey = element.id || element;
		if (!elementIDMap.has(elkey)) {
			elementIDMap.set(elkey, result);
			elementMapUID += 1;
		} else result = elementIDMap.get(elkey);
	}
	return result;
};
/**
* Shortcut for the `Array.isArray()` static method.
*
* @param obj array-like iterable object
* @returns the query result
*/
const isArray = (obj) => Array.isArray(obj);
/**
* Shortcut for `HTMLElement.closest` method which also works
* with children of `ShadowRoot`. The order of the parameters
* is intentional since they're both required.
*
* @see https://stackoverflow.com/q/54520554/803358
*
* @param element target Element to check
* @param selector the selector string
* @returns the query result
*/
const closest = (element, selector) => {
	if (!element || !selector) return null;
	return element.closest(selector) || closest(element.getRootNode().host, selector) || null;
};
/**
* Shortcut for `Element.getElementsByClassName` method. Some `Node` elements
* like `ShadowRoot` do not support `getElementsByClassName`.
*
* @param selector the class name
* @param parent optional Element to look into
* @returns the 'HTMLCollection'
*/
const getElementsByClassName = (selector, parent) => {
	return (isNode(parent) ? parent : getDocument()).getElementsByClassName(selector);
};
/**
* Returns the first `Element` that matches a selector, or the target
* element when one is provided.
*
* @param selector the input selector or target element
* @param parent optional node to look into
* @returns the `Element` or `null`
*/
const querySelector = (selector, parent) => {
	if (isElement(selector)) return selector;
	return (isNode(parent) ? parent : getDocument()).querySelector(selector);
};
// node_modules/.pnpm/@thednp+color@2.0.2/node_modules/@thednp/color/dist/index.mjs
/**
* A list of explicit default non-color values.
*/
const nonColors$1 = [
	"transparent",
	"currentColor",
	"inherit",
	"revert",
	"initial"
];
/**
* Rounds a color component to an integer.
*
* @param v - Numeric value.
* @returns Nearest integer, with `.5` rounded up.
*/
const roundPart$2 = (v) => {
	const floor = Math.floor(v);
	return v - floor < .5 ? floor : Math.round(v);
};
/**
* 148 Web Colors
* <https://en.wikipedia.org/wiki/Web_colors>
*/
const webColors = [
	["aliceblue", {
		r: 240,
		g: 248,
		b: 255
	}],
	["antiquewhite", {
		r: 250,
		g: 235,
		b: 215
	}],
	["aqua", {
		r: 0,
		g: 255,
		b: 255
	}],
	["aquamarine", {
		r: 127,
		g: 255,
		b: 212
	}],
	["azure", {
		r: 240,
		g: 255,
		b: 255
	}],
	["beige", {
		r: 245,
		g: 245,
		b: 220
	}],
	["bisque", {
		r: 255,
		g: 228,
		b: 196
	}],
	["black", {
		r: 0,
		g: 0,
		b: 0
	}],
	["blanchedalmond", {
		r: 255,
		g: 235,
		b: 205
	}],
	["blue", {
		r: 0,
		g: 0,
		b: 255
	}],
	["blueviolet", {
		r: 138,
		g: 43,
		b: 226
	}],
	["brown", {
		r: 165,
		g: 42,
		b: 42
	}],
	["burlywood", {
		r: 222,
		g: 184,
		b: 135
	}],
	["cadetblue", {
		r: 95,
		g: 158,
		b: 160
	}],
	["chartreuse", {
		r: 127,
		g: 255,
		b: 0
	}],
	["chocolate", {
		r: 210,
		g: 105,
		b: 30
	}],
	["coral", {
		r: 255,
		g: 127,
		b: 80
	}],
	["cornflowerblue", {
		r: 100,
		g: 149,
		b: 237
	}],
	["cornsilk", {
		r: 255,
		g: 248,
		b: 220
	}],
	["crimson", {
		r: 220,
		g: 20,
		b: 60
	}],
	["cyan", {
		r: 0,
		g: 255,
		b: 255
	}],
	["darkblue", {
		r: 0,
		g: 0,
		b: 139
	}],
	["darkcyan", {
		r: 0,
		g: 139,
		b: 139
	}],
	["darkgoldenrod", {
		r: 184,
		g: 134,
		b: 11
	}],
	["darkgray", {
		r: 169,
		g: 169,
		b: 169
	}],
	["darkgreen", {
		r: 0,
		g: 100,
		b: 0
	}],
	["darkgrey", {
		r: 169,
		g: 169,
		b: 169
	}],
	["darkkhaki", {
		r: 189,
		g: 183,
		b: 107
	}],
	["darkmagenta", {
		r: 139,
		g: 0,
		b: 139
	}],
	["darkolivegreen", {
		r: 85,
		g: 107,
		b: 47
	}],
	["darkorange", {
		r: 255,
		g: 140,
		b: 0
	}],
	["darkorchid", {
		r: 153,
		g: 50,
		b: 204
	}],
	["darkred", {
		r: 139,
		g: 0,
		b: 0
	}],
	["darksalmon", {
		r: 233,
		g: 150,
		b: 122
	}],
	["darkseagreen", {
		r: 143,
		g: 188,
		b: 143
	}],
	["darkslateblue", {
		r: 72,
		g: 61,
		b: 139
	}],
	["darkslategray", {
		r: 47,
		g: 79,
		b: 79
	}],
	["darkslategrey", {
		r: 47,
		g: 79,
		b: 79
	}],
	["darkturquoise", {
		r: 0,
		g: 206,
		b: 209
	}],
	["darkviolet", {
		r: 148,
		g: 0,
		b: 211
	}],
	["deeppink", {
		r: 255,
		g: 20,
		b: 147
	}],
	["deepskyblue", {
		r: 0,
		g: 191,
		b: 255
	}],
	["dimgray", {
		r: 105,
		g: 105,
		b: 105
	}],
	["dimgrey", {
		r: 105,
		g: 105,
		b: 105
	}],
	["dodgerblue", {
		r: 30,
		g: 144,
		b: 255
	}],
	["firebrick", {
		r: 178,
		g: 34,
		b: 34
	}],
	["floralwhite", {
		r: 255,
		g: 250,
		b: 240
	}],
	["forestgreen", {
		r: 34,
		g: 139,
		b: 34
	}],
	["fuchsia", {
		r: 255,
		g: 0,
		b: 255
	}],
	["gainsboro", {
		r: 220,
		g: 220,
		b: 220
	}],
	["ghostwhite", {
		r: 248,
		g: 248,
		b: 255
	}],
	["goldenrod", {
		r: 218,
		g: 165,
		b: 32
	}],
	["gold", {
		r: 255,
		g: 215,
		b: 0
	}],
	["gray", {
		r: 128,
		g: 128,
		b: 128
	}],
	["green", {
		r: 0,
		g: 128,
		b: 0
	}],
	["greenyellow", {
		r: 173,
		g: 255,
		b: 47
	}],
	["grey", {
		r: 128,
		g: 128,
		b: 128
	}],
	["honeydew", {
		r: 240,
		g: 255,
		b: 240
	}],
	["hotpink", {
		r: 255,
		g: 105,
		b: 180
	}],
	["indianred", {
		r: 205,
		g: 92,
		b: 92
	}],
	["indigo", {
		r: 75,
		g: 0,
		b: 130
	}],
	["ivory", {
		r: 255,
		g: 255,
		b: 240
	}],
	["khaki", {
		r: 240,
		g: 230,
		b: 140
	}],
	["lavenderblush", {
		r: 255,
		g: 240,
		b: 245
	}],
	["lavender", {
		r: 230,
		g: 230,
		b: 250
	}],
	["lawngreen", {
		r: 124,
		g: 252,
		b: 0
	}],
	["lemonchiffon", {
		r: 255,
		g: 250,
		b: 205
	}],
	["lightblue", {
		r: 173,
		g: 216,
		b: 230
	}],
	["lightcoral", {
		r: 240,
		g: 128,
		b: 128
	}],
	["lightcyan", {
		r: 224,
		g: 255,
		b: 255
	}],
	["lightgoldenrodyellow", {
		r: 250,
		g: 250,
		b: 210
	}],
	["lightgray", {
		r: 211,
		g: 211,
		b: 211
	}],
	["lightgreen", {
		r: 144,
		g: 238,
		b: 144
	}],
	["lightgrey", {
		r: 211,
		g: 211,
		b: 211
	}],
	["lightpink", {
		r: 255,
		g: 182,
		b: 193
	}],
	["lightsalmon", {
		r: 255,
		g: 160,
		b: 122
	}],
	["lightseagreen", {
		r: 32,
		g: 178,
		b: 170
	}],
	["lightskyblue", {
		r: 135,
		g: 206,
		b: 250
	}],
	["lightslategray", {
		r: 119,
		g: 136,
		b: 153
	}],
	["lightslategrey", {
		r: 119,
		g: 136,
		b: 153
	}],
	["lightsteelblue", {
		r: 176,
		g: 196,
		b: 222
	}],
	["lightyellow", {
		r: 255,
		g: 255,
		b: 224
	}],
	["lime", {
		r: 0,
		g: 255,
		b: 0
	}],
	["limegreen", {
		r: 50,
		g: 205,
		b: 50
	}],
	["linen", {
		r: 250,
		g: 240,
		b: 230
	}],
	["magenta", {
		r: 255,
		g: 0,
		b: 255
	}],
	["maroon", {
		r: 128,
		g: 0,
		b: 0
	}],
	["mediumaquamarine", {
		r: 102,
		g: 205,
		b: 170
	}],
	["mediumblue", {
		r: 0,
		g: 0,
		b: 205
	}],
	["mediumorchid", {
		r: 186,
		g: 85,
		b: 211
	}],
	["mediumpurple", {
		r: 147,
		g: 112,
		b: 219
	}],
	["mediumseagreen", {
		r: 60,
		g: 179,
		b: 113
	}],
	["mediumslateblue", {
		r: 123,
		g: 104,
		b: 238
	}],
	["mediumspringgreen", {
		r: 0,
		g: 250,
		b: 154
	}],
	["mediumturquoise", {
		r: 72,
		g: 209,
		b: 204
	}],
	["mediumvioletred", {
		r: 199,
		g: 21,
		b: 133
	}],
	["midnightblue", {
		r: 25,
		g: 25,
		b: 112
	}],
	["mintcream", {
		r: 245,
		g: 255,
		b: 250
	}],
	["mistyrose", {
		r: 255,
		g: 228,
		b: 225
	}],
	["moccasin", {
		r: 255,
		g: 228,
		b: 181
	}],
	["navajowhite", {
		r: 255,
		g: 222,
		b: 173
	}],
	["navy", {
		r: 0,
		g: 0,
		b: 128
	}],
	["oldlace", {
		r: 253,
		g: 245,
		b: 230
	}],
	["olive", {
		r: 128,
		g: 128,
		b: 0
	}],
	["olivedrab", {
		r: 107,
		g: 142,
		b: 35
	}],
	["orange", {
		r: 255,
		g: 165,
		b: 0
	}],
	["orangered", {
		r: 255,
		g: 69,
		b: 0
	}],
	["orchid", {
		r: 218,
		g: 112,
		b: 214
	}],
	["palegoldenrod", {
		r: 238,
		g: 232,
		b: 170
	}],
	["palegreen", {
		r: 152,
		g: 251,
		b: 152
	}],
	["paleturquoise", {
		r: 175,
		g: 238,
		b: 238
	}],
	["palevioletred", {
		r: 219,
		g: 112,
		b: 147
	}],
	["papayawhip", {
		r: 255,
		g: 239,
		b: 213
	}],
	["peachpuff", {
		r: 255,
		g: 218,
		b: 185
	}],
	["peru", {
		r: 205,
		g: 133,
		b: 63
	}],
	["pink", {
		r: 255,
		g: 192,
		b: 203
	}],
	["plum", {
		r: 221,
		g: 160,
		b: 221
	}],
	["powderblue", {
		r: 176,
		g: 224,
		b: 230
	}],
	["purple", {
		r: 128,
		g: 0,
		b: 128
	}],
	["rebeccapurple", {
		r: 102,
		g: 51,
		b: 153
	}],
	["red", {
		r: 255,
		g: 0,
		b: 0
	}],
	["rosybrown", {
		r: 188,
		g: 143,
		b: 143
	}],
	["royalblue", {
		r: 65,
		g: 105,
		b: 225
	}],
	["saddlebrown", {
		r: 139,
		g: 69,
		b: 19
	}],
	["salmon", {
		r: 250,
		g: 128,
		b: 114
	}],
	["sandybrown", {
		r: 244,
		g: 164,
		b: 96
	}],
	["seagreen", {
		r: 46,
		g: 139,
		b: 87
	}],
	["seashell", {
		r: 255,
		g: 245,
		b: 238
	}],
	["sienna", {
		r: 160,
		g: 82,
		b: 45
	}],
	["silver", {
		r: 192,
		g: 192,
		b: 192
	}],
	["skyblue", {
		r: 135,
		g: 206,
		b: 235
	}],
	["slateblue", {
		r: 106,
		g: 90,
		b: 205
	}],
	["slategray", {
		r: 112,
		g: 128,
		b: 144
	}],
	["slategrey", {
		r: 112,
		g: 128,
		b: 144
	}],
	["snow", {
		r: 255,
		g: 250,
		b: 250
	}],
	["springgreen", {
		r: 0,
		g: 255,
		b: 127
	}],
	["steelblue", {
		r: 70,
		g: 130,
		b: 180
	}],
	["tan", {
		r: 210,
		g: 180,
		b: 140
	}],
	["teal", {
		r: 0,
		g: 128,
		b: 128
	}],
	["thistle", {
		r: 216,
		g: 191,
		b: 216
	}],
	["tomato", {
		r: 255,
		g: 99,
		b: 71
	}],
	["turquoise", {
		r: 64,
		g: 224,
		b: 208
	}],
	["violet", {
		r: 238,
		g: 130,
		b: 238
	}],
	["wheat", {
		r: 245,
		g: 222,
		b: 179
	}],
	["white", {
		r: 255,
		g: 255,
		b: 255
	}],
	["whitesmoke", {
		r: 245,
		g: 245,
		b: 245
	}],
	["yellow", {
		r: 255,
		g: 255,
		b: 0
	}],
	["yellowgreen", {
		r: 154,
		g: 205,
		b: 50
	}]
];
/** Supported CSS hue-angle unit names. */
const ANGLES = "deg|rad|grad|turn";
/** CSS integer pattern, including an optional percentage. */
const CSS_INTEGER = "[-\\+]?\\d+%?";
/** CSS decimal-number pattern, including an optional percentage. */
const CSS_NUMBER = "[-\\+]?\\d*\\.\\d+%?";
/** CSS angle pattern used by CSS4 hue values. */
const CSS_ANGLE = `[-\\+]?\\d*\\.?\\d+(?:${ANGLES})?`;
/** Either a CSS integer or decimal number. */
const CSS_UNIT = `(?:${CSS_NUMBER})|(?:${CSS_INTEGER})`;
/** A CSS unit that may also omit a value, for permissive legacy parsing. */
const CSS_UNIT2 = `(?:${CSS_UNIT})|(?:${CSS_ANGLE}?)`;
/** Optional whitespace, an opening parenthesis, and whitespace. */
const START_MATCH = "(?:[\\s|\\(\\s|\\s\\(\\s]+)?";
/** Optional whitespace and a closing parenthesis. */
const END_MATCH = "(?:[\\s|\\)\\s]+)?";
/** Legacy comma, pipe, or whitespace separator. */
const SEP = "(?:[,|\\s]+)";
/** Optional legacy separator, including a CSS4 alpha slash. */
const SEP2 = "(?:[,|\\/\\s]*)?";
/** Parentheses and commas are optional; whitespace may replace separators. */
const PERMISSIVE_MATCH = `${START_MATCH}(${CSS_UNIT2})${SEP}(${CSS_UNIT})${SEP}(${CSS_UNIT})${SEP2}(${CSS_UNIT})?${END_MATCH}`;
/** Permissive CIE Lab / OKLab arguments; parens, commas, and alpha separator are optional. */
const LAB_ARGUMENTS = `${START_MATCH}(${CSS_UNIT})${SEP}(${CSS_UNIT})${SEP}(${CSS_UNIT})${SEP2}(${CSS_UNIT})?${END_MATCH}`;
/** Permissive CIE LCH / OKLCH arguments; the hue accepts an angle unit. */
const LCH_ARGUMENTS = `${START_MATCH}(${CSS_UNIT})${SEP}(${CSS_UNIT})${SEP}(${CSS_ANGLE})${SEP2}(${CSS_UNIT})?${END_MATCH}`;
/** OKLab arguments share the permissive Lab pattern. */
const OKLAB_ARGUMENTS = LAB_ARGUMENTS;
/** OKLCH arguments share the permissive LCH pattern. */
const OKLCH_ARGUMENTS = LCH_ARGUMENTS;
/** Named regular expressions used by the public parser and color utilities. */
const matchers = {
	/** Generic CSS unit matcher. */
	CSS_UNIT: new RegExp(CSS_UNIT2),
	/** Hue-angle unit alternation. */
	ANGLES,
	/** CSS angle pattern. */
	CSS_ANGLE,
	/** CSS integer pattern. */
	CSS_INTEGER,
	/** CSS decimal-number pattern. */
	CSS_NUMBER,
	/** Permissive CSS unit pattern. */
	CSS_UNIT2,
	/** Reusable permissive three-component pattern. */
	PERMISSIVE_MATCH,
	/** Legacy and modern HWB matcher. */
	hwb: new RegExp(`hwb${PERMISSIVE_MATCH}`),
	/** Legacy and modern RGB matcher. */
	rgb: new RegExp(`rgb(?:a)?${PERMISSIVE_MATCH}`),
	/** Legacy and modern HSL matcher. */
	hsl: new RegExp(`hsl(?:a)?${PERMISSIVE_MATCH}`),
	/** Legacy and modern HSV matcher. */
	hsv: new RegExp(`hsv(?:a)?${PERMISSIVE_MATCH}`),
	/** Three-digit hexadecimal matcher. */
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	/** Six-digit hexadecimal matcher. */
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	/** Four-digit hexadecimal matcher. */
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	/** Eight-digit hexadecimal matcher. */
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	/** Permissive CSS Color 4 CIE Lab matcher. */
	lab: new RegExp(`^lab${LAB_ARGUMENTS}`),
	/** Permissive CSS Color 4 CIE LCH matcher. */
	lch: new RegExp(`^lch${LCH_ARGUMENTS}`),
	/** Permissive CSS Color 4 OKLab matcher. */
	oklab: new RegExp(`^oklab${OKLAB_ARGUMENTS}`),
	/** Permissive CSS Color 4 OKLCH matcher. */
	oklch: new RegExp(`^oklch${OKLCH_ARGUMENTS}`)
};
/**
* Checks whether text is a supported CSS non-color keyword.
*
* @param str - Input string.
* @returns Whether the string is a supported non-color keyword.
*/
const isNonColor = (str) => {
	return nonColors$1.includes(str);
};
/**
* Checks whether an object contains every key in a reference color shape.
*
* @param obj - Candidate input value.
* @param inst - Reference object whose keys define a color family.
* @returns Whether `obj` contains all reference keys.
*/
const isColorType = (obj, inst) => {
	return obj !== null && typeof obj === "object" && Object.keys(inst).every((c) => c in obj);
};
/**
* Detects decimal `1` so it can be treated as `100%`.
*
* @param n - Numeric or string input.
* @returns Whether the value is decimal one.
*
* @see http://stackoverflow.com/questions/7422072/javascript-how-to-detect-number-as-a-decimal-including-1-0
*/
const isOnePointZero = (n) => {
	return `${n}`.includes(".") && parseFloat(n) === 1;
};
/**
* Checks whether an input is a CSS percentage string.
*
* @param n - Numeric or string input.
* @returns Whether the input is a percentage string.
*/
const isPercentage = (n) => {
	return typeof n === "string" && n.includes("%");
};
/**
* Checks whether a value looks like a supported CSS unit.
*
* @param comp - Numeric or string value.
* @returns Whether the value matches a CSS unit pattern.
*/
const isValidCSSUnit = (comp) => {
	return Boolean(matchers.CSS_UNIT.exec(`${comp}`));
};
/** Format identifiers that `toString()` can serialize directly. */
const COLOR_FORMAT = [
	"rgb",
	"hex",
	"hsl",
	"hsv",
	"hwb",
	"lab",
	"lch",
	"oklab",
	"oklch"
];
/**
* Checks whether a string is a named web colour.
*
* @param color - Lowercase input string.
* @returns Whether the string is a known web colour.
*
* @see https://stackoverflow.com/a/16994164
*/
const isColorName = (color) => {
	if (nonColors$1.includes(color) || ["#", ...COLOR_FORMAT].some((f) => color.includes(f))) return false;
	return webColors.some(([c]) => color === c);
};
/** Tolerance used to snap floating-point values to normalized bounds. */
const EPSILON$2 = 1e-6;
/**
* Snaps values within epsilon of `0` or `1` to those bounds.
*
* @param n - Normalized value.
* @param max - Reference maximum used by the original unit.
* @returns Normalized value with boundary noise removed.
*/
const roundAroundEpsilon = (n, max) => Math.abs(n * max - max) < EPSILON$2 ? 1 : n < EPSILON$2 ? 0 : n;
/**
* Takes input from `[0, 100|255|360]` and returns it as `[0, 1]`.
*
* @param input - Numeric or CSS unit value.
* @param max - Reference maximum, usually `100`, `255`, or `360`.
* @returns Normalized value in `[0, 1]`.
*
* @see https://github.com/thednp/solid-color-picker/issues/2
*/
const bound01 = (input, max) => {
	let n = input;
	if (isOnePointZero(input)) n = "100%";
	if (isPercentage(n)) return Number.parseFloat(n) / 100;
	n = typeof n !== "number" ? Number.parseFloat(n) : n;
	if (max === 360) n = (n < 0 ? n % max + max : n > 360 ? n % max : n) / max;
	else {
		n = Math.min(max, Math.max(0, n));
		n = n / max;
	}
	return roundAroundEpsilon(n, max);
};
/**
* Returns a valid alpha value in `[0, 1]`; invalid values become `1`.
*
* @param a - Numeric or CSS alpha value.
* @returns Alpha in `[0, 1]`.
*/
const boundAlpha = (a) => {
	let na = parseFloat(a);
	if (Number.isNaN(na) || na < 0 || na > 1) na = 1;
	return na;
};
/**
* Forces a number into `[0, 1]`.
*
* @param v - Numeric value.
* @returns Value clamped to `[0, 1]`.
*/
const clamp01 = (v) => {
	return Math.min(1, Math.max(0, v));
};
/**
* Forces a hexadecimal value to contain two characters.
*
* @param c - String representation of a hexadecimal value.
* @returns Padded hexadecimal string.
*/
const pad2 = (c) => {
	return c.length === 1 ? `0${c}` : String(c);
};
/** Case-sensitive name lookup for the bundled web-color table. */
const webColorsByName = new Map(webColors.map(([name, rgb]) => [name, rgb]));
/**
* Returns the RGB value of a named web colour.
*
* @param name - Case-insensitive web-color name.
* @returns A new normalized RGB object in `[0, 1]`.
* @throws When `name` is not a known web colour.
*/
const getRGBFromName = (name) => {
	const rgbValue = webColorsByName.get(name.toLowerCase());
	if (!rgbValue) throw new Error(`Unknown web colour: ${name}`);
	return {
		r: rgbValue.r,
		g: rgbValue.g,
		b: rgbValue.b
	};
};
/**
* Converts a base-16 hexadecimal value into a base-10 integer.
*
* @param val - One or more hexadecimal digits.
* @returns Base-10 integer value.
*/
const parseIntFromHex = (val) => {
	return parseInt(val, 16);
};
/**
* Converts a hexadecimal channel value to a normalized decimal value.
*
* @param h - Two hexadecimal digits.
* @returns Normalized channel value in `[0, 1]`.
*/
const convertHexToDecimal = (h) => {
	return parseIntFromHex(h) / 255;
};
/**
* Converts a normalized decimal channel value to hexadecimal.
*
* @param d - Normalized channel value in `[0, 1]`.
* @returns Two-digit hexadecimal channel value.
*/
const convertDecimalToHex = (d) => {
	return roundPart$2(d * 255).toString(16);
};
/**
* Converts an RGB colour value to HSL.
*
* @param r - Red channel in `[0, 1]`.
* @param g - Green channel in `[0, 1]`.
* @param b - Blue channel in `[0, 1]`.
* @returns HSL values in `[0, 1]`.
*/
const rgbToHsl = (r, g, b) => {
	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	let h = 0;
	let s = 0;
	const l = (max + min) / 2;
	if (max === min) {
		s = 0;
		h = 0;
	} else {
		const d = max - min;
		s = l > .5 ? d / (2 - max - min) : d / (max + min);
		if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
		else if (max === g) h = (b - r) / d + 2;
		else h = (r - g) / d + 4;
		h /= 6;
	}
	return {
		h,
		s,
		l
	};
};
/**
* Converts an RGB colour value to HSLA without an intermediate object.
*
* @param r - Red channel in `[0, 1]`.
* @param g - Green channel in `[0, 1]`.
* @param b - Blue channel in `[0, 1]`.
* @param a - Alpha in `[0, 1]`.
* @returns HSL and alpha values in `[0, 1]`.
*/
const rgbToHsla = (r, g, b, a) => {
	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	let h = 0;
	let s = 0;
	const l = (max + min) / 2;
	if (max === min) {
		s = 0;
		h = 0;
	} else {
		const d = max - min;
		s = l > .5 ? d / (2 - max - min) : d / (max + min);
		if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
		else if (max === g) h = (b - r) / d + 2;
		else h = (r - g) / d + 4;
		h /= 6;
	}
	return {
		h,
		s,
		l,
		a
	};
};
/**
* Returns a normalized RGB component value for an HSL hue segment.
*
* @param p - First intermediate HSL value.
* @param q - Second intermediate HSL value.
* @param t - Hue offset in `[0, 1]`.
* @returns Normalized RGB channel value in `[0, 1]`.
*/
const hueToRgb = (p, q, t) => {
	let T = t;
	if (T < 0) T += 1;
	if (T > 1) T -= 1;
	if (T < 1 / 6) return p + (q - p) * (6 * T);
	if (T < .5) return q;
	if (T < 2 / 3) return p + (q - p) * (2 / 3 - T) * 6;
	return p;
};
/**
* Converts an HSL colour value to RGB.
*
* @param h - Hue in `[0, 1]`.
* @param s - Saturation in `[0, 1]`.
* @param l - Lightness in `[0, 1]`.
* @returns Normalized RGB channels.
*/
const hslToRgb = (h, s, l) => {
	let r = 0;
	let g = 0;
	let b = 0;
	if (s === 0) {
		g = l;
		b = l;
		r = l;
	} else {
		const q = l < .5 ? l * (1 + s) : l + s - l * s;
		const p = 2 * l - q;
		r = hueToRgb(p, q, h + 1 / 3);
		g = hueToRgb(p, q, h);
		b = hueToRgb(p, q, h - 1 / 3);
	}
	return {
		r,
		g,
		b
	};
};
/**
* Returns an HWB colour object from an RGB colour object.
*
* @param r - Red channel in `[0, 1]`.
* @param g - Green channel in `[0, 1]`.
* @param b - Blue channel in `[0, 1]`.
* @returns HWB values in `[0, 1]`.
*
* @link https://www.w3.org/TR/css-color-4/#hwb-to-rgb
* @link http://alvyray.com/Papers/CG/hwb2rgb.htm
*/
const rgbToHwb = (r, g, b) => {
	let f = 0;
	let i = 0;
	const whiteness = Math.min(r, g, b);
	const max = Math.max(r, g, b);
	const black = 1 - max;
	if (max === whiteness) return {
		h: 0,
		w: whiteness,
		b: black
	};
	if (r === whiteness) {
		f = g - b;
		i = 3;
	} else if (g === whiteness) {
		f = b - r;
		i = 5;
	} else {
		f = r - g;
		i = 1;
	}
	const h = (i - f / (max - whiteness)) / 6;
	return {
		h: h === 1 ? 0 : h,
		w: whiteness,
		b: black
	};
};
/**
* Returns an HWBA colour object from an RGB colour object without an
* intermediate object.
*
* @param r - Red channel in `[0, 1]`.
* @param g - Green channel in `[0, 1]`.
* @param b - Blue channel in `[0, 1]`.
* @param a - Alpha in `[0, 1]`.
* @returns HWB and alpha values in `[0, 1]`.
*
* @link https://www.w3.org/TR/css-color-4/#hwb-to-rgb
* @link http://alvyray.com/Papers/CG/hwb2rgb.htm
*/
const rgbToHwba = (r, g, b, a) => {
	let f = 0;
	let i = 0;
	const whiteness = Math.min(r, g, b);
	const max = Math.max(r, g, b);
	const black = 1 - max;
	if (max === whiteness) return {
		h: 0,
		w: whiteness,
		b: black,
		a
	};
	if (r === whiteness) {
		f = g - b;
		i = 3;
	} else if (g === whiteness) {
		f = b - r;
		i = 5;
	} else {
		f = r - g;
		i = 1;
	}
	const h = (i - f / (max - whiteness)) / 6;
	return {
		h: h === 1 ? 0 : h,
		w: whiteness,
		b: black,
		a
	};
};
/**
* Returns an RGB colour object from an HWB colour.
*
* @param H - Hue in `[0, 1]`.
* @param W - Whiteness in `[0, 1]`.
* @param B - Blackness in `[0, 1]`.
* @returns Normalized RGB channels.
*
* @link https://www.w3.org/TR/css-color-4/#hwb-to-rgb
* @link http://alvyray.com/Papers/CG/hwb2rgb.htm
*/
const hwbToRgb = (H, W, B) => {
	if (W + B >= 1) {
		const gray = W / (W + B);
		return {
			r: gray,
			g: gray,
			b: gray
		};
	}
	const { r: sourceR, g: sourceG, b: sourceB } = hslToRgb(H, 1, .5);
	const range = 1 - W - B;
	return {
		r: sourceR * range + W,
		g: sourceG * range + W,
		b: sourceB * range + W
	};
};
/**
* Converts an RGB colour value to HSV.
*
* @param r - Red channel in `[0, 1]`.
* @param g - Green channel in `[0, 1]`.
* @param b - Blue channel in `[0, 1]`.
* @returns HSV values in `[0, 1]`.
*/
const rgbToHsv = (r, g, b) => {
	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	let h = 0;
	const v = max;
	const d = max - min;
	const s = max === 0 ? 0 : d / max;
	if (max === min) h = 0;
	else if (r === max) {
		h = (g - b) / d + (g < b ? 6 : 0);
		h /= 6;
	} else if (g === max) {
		h = (b - r) / d + 2;
		h /= 6;
	} else {
		h = (r - g) / d + 4;
		h /= 6;
	}
	return {
		h,
		s,
		v
	};
};
/**
* Converts an RGB colour value to HSVA without an intermediate object.
*
* @param r - Red channel in `[0, 1]`.
* @param g - Green channel in `[0, 1]`.
* @param b - Blue channel in `[0, 1]`.
* @param a - Alpha in `[0, 1]`.
* @returns HSV and alpha values in `[0, 1]`.
*/
const rgbToHsva = (r, g, b, a) => {
	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	let h = 0;
	const v = max;
	const d = max - min;
	const s = max === 0 ? 0 : d / max;
	if (max === min) h = 0;
	else if (r === max) {
		h = (g - b) / d + (g < b ? 6 : 0);
		h /= 6;
	} else if (g === max) {
		h = (b - r) / d + 2;
		h /= 6;
	} else {
		h = (r - g) / d + 4;
		h /= 6;
	}
	return {
		h,
		s,
		v,
		a
	};
};
/**
* Converts an HSV colour value to RGB.
*
* @param H - Hue in `[0, 1]`.
* @param S - Saturation in `[0, 1]`.
* @param V - Value, or brightness, in `[0, 1]`.
* @returns Normalized RGB channels.
*/
const hsvToRgb = (H, S, V) => {
	const h = H * 6;
	const s = S;
	const v = V;
	const i = Math.floor(h);
	const f = h - i;
	const p = v * (1 - s);
	const q = v * (1 - f * s);
	const t = v * (1 - (1 - f) * s);
	const mod = i % 6;
	let r;
	let g;
	let b;
	switch (mod) {
		case 0:
			r = v;
			g = t;
			b = p;
			break;
		case 1:
			r = q;
			g = v;
			b = p;
			break;
		case 2:
			r = p;
			g = v;
			b = t;
			break;
		case 3:
			r = p;
			g = q;
			b = v;
			break;
		case 4:
			r = t;
			g = p;
			b = v;
			break;
		default:
			r = v;
			g = p;
			b = q;
	}
	return {
		r,
		g,
		b
	};
};
/**
* Converts an RGB colour to hexadecimal.
*
* @param r - Red channel in `[0, 255]`.
* @param g - Green channel in `[0, 255]`.
* @param b - Blue channel in `[0, 255]`.
* @param allow3Char - Allow 3-digit shorthand when digit pairs repeat.
* @returns 3 or 6 hexadecimal digits without a leading `#`.
*/
const rgbToHex = (r, g, b, allow3Char) => {
	const hex = [
		pad2(roundPart$2(r).toString(16)),
		pad2(roundPart$2(g).toString(16)),
		pad2(roundPart$2(b).toString(16))
	];
	if (allow3Char && hex[0].charAt(0) === hex[0].charAt(1) && hex[1].charAt(0) === hex[1].charAt(1) && hex[2].charAt(0) === hex[2].charAt(1)) return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0);
	return hex.join("");
};
/**
* Converts an RGBA color plus alpha transparency to hexadecimal.
*
* @param r - Red channel in `[0, 255]`.
* @param g - Green channel in `[0, 255]`.
* @param b - Blue channel in `[0, 255]`.
* @param a - Alpha in `[0, 1]`.
* @param allow4Char - Allow 4-digit shorthand when all digit pairs repeat.
* @returns 4, 6, or 8 hexadecimal digits without a leading `#`.
*/
const rgbaToHex = (r, g, b, a, allow4Char) => {
	const hex = [
		pad2(roundPart$2(r).toString(16)),
		pad2(roundPart$2(g).toString(16)),
		pad2(roundPart$2(b).toString(16)),
		pad2(convertDecimalToHex(a))
	];
	if (allow4Char && hex[0].charAt(0) === hex[0].charAt(1) && hex[1].charAt(0) === hex[1].charAt(1) && hex[2].charAt(0) === hex[2].charAt(1) && hex[3].charAt(0) === hex[3].charAt(1)) return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0) + hex[3].charAt(0);
	return hex.join("");
};
/**
* Converts a gamma-encoded sRGB channel in `[0, 1]` to linear light.
*
* @param channel - Gamma-encoded sRGB channel value.
* @returns Linear-light channel value.
*
* @see https://www.w3.org/TR/css-color-4/#color-conversion-code
*/
const srgbToLinear = (channel) => {
	return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
};
/**
* Converts gamma-encoded normalized sRGB to OKLab.
*
* @param r - Red channel in `[0, 1]`.
* @param g - Green channel in `[0, 1]`.
* @param b - Blue channel in `[0, 1]`.
* @returns OKLab values, with `l` in `[0, 1]`.
*
* @see https://bottosson.github.io/posts/oklab/
* @see https://www.w3.org/TR/css-color-4/#color-conversion-code
*/
const rgbToOklab = (r, g, b) => {
	const linearR = srgbToLinear(r);
	const linearG = srgbToLinear(g);
	const linearB = srgbToLinear(b);
	const l = .4122214708 * linearR + .5363325363 * linearG + .0514459929 * linearB;
	const m = .2119034982 * linearR + .6806995451 * linearG + .1073969566 * linearB;
	const s = .0883024619 * linearR + .2817188376 * linearG + .6299787005 * linearB;
	const lRoot = Math.cbrt(l);
	const mRoot = Math.cbrt(m);
	const sRoot = Math.cbrt(s);
	return {
		l: .2104542553 * lRoot + .793617785 * mRoot - .0040720468 * sRoot,
		a: 1.9779984951 * lRoot - 2.428592205 * mRoot + .4505937099 * sRoot,
		b: .0259040371 * lRoot + .7827717662 * mRoot - .808675766 * sRoot
	};
};
/** OKLCH epsilon below which hue is powerless. */
const HUE_EPSILON$1 = 4e-6;
/**
* Converts OKLab to OKLCH. A powerless hue is normalized to `0`.
*
* @param color - OKLab values, with `l` in `[0, 1]`.
* @returns OKLCH values, with hue in degrees.
*
* @see https://www.w3.org/TR/css-color-4/#lab-to-lch
*/
const oklabToOklch = ({ l, a, b }) => {
	const c = Math.sqrt(a * a + b * b);
	let h = Math.atan2(b, a) * 180 / Math.PI;
	if (h < 0) h += 360;
	if (c <= HUE_EPSILON$1) h = 0;
	return {
		l,
		c,
		h
	};
};
/** D50 reference white used by CIE Lab. */
const D50$1 = [
	.3457 / .3585,
	1,
	.2958 / .3585
];
/** Bradford chromatic adaptation from D65 to D50. */
const D65_TO_D50 = [
	[
		1.0479297925449969,
		.022946870601609652,
		-.05019226628920524
	],
	[
		.02962780877005599,
		.9904344267538799,
		-.017073799063418826
	],
	[
		-.009243040646204504,
		.015055191490298152,
		.7518742814281371
	]
];
/** Linear-light sRGB (D65) to XYZ (D65). */
const SRGB_TO_XYZ = [
	[
		.41239079926595934,
		.357584339383878,
		.1804807884018343
	],
	[
		.21263900587151027,
		.715168678767756,
		.07219231536073371
	],
	[
		.01933081871559182,
		.11919477979462598,
		.9505321522496607
	]
];
/** CIE Lab linear-light threshold. */
const EPSILON$1 = 216 / 24389;
/** CIE Lab linear-light slope constant. */
const KAPPA$1 = 24389 / 27;
/**
* Multiplies a three-component column vector by a 3x3 matrix.
*
* @param matrix - Row-major 3x3 matrix.
* @param vector - Three-component vector.
* @returns Transformed three-component vector.
*/
const multiply$1 = (matrix, vector) => matrix.map((row) => row.reduce((sum, coefficient, index) => sum + coefficient * vector[index], 0));
/**
* Converts gamma-encoded normalized sRGB to CIE Lab (D50).
*
* @param r - Red channel in `[0, 1]`.
* @param g - Green channel in `[0, 1]`.
* @param b - Blue channel in `[0, 1]`.
* @returns CIE Lab values, with `l` in `[0, 100]`.
*
* @see https://www.w3.org/TR/css-color-4/#color-conversion-code
*/
const rgbToLab = (r, g, b) => {
	const xyzD65 = multiply$1(SRGB_TO_XYZ, [
		srgbToLinear(r),
		srgbToLinear(g),
		srgbToLinear(b)
	]);
	const f = multiply$1(D65_TO_D50, xyzD65).map((value, index) => value / D50$1[index]).map((value) => value > EPSILON$1 ? Math.cbrt(value) : (KAPPA$1 * value + 16) / 116);
	return {
		l: 116 * f[1] - 16,
		a: 500 * (f[0] - f[1]),
		b: 200 * (f[1] - f[2])
	};
};
/** CIE LCH epsilon below which hue is powerless. */
const HUE_EPSILON = .0015;
/**
* Converts CIE Lab to CIE LCH. A powerless hue is normalized to `0`.
*
* @param color - CIE Lab values, with `l` in `[0, 100]`.
* @returns CIE LCH values, with hue in degrees.
*
* @see https://www.w3.org/TR/css-color-4/#lab-to-lch
*/
const labToLch = ({ l, a, b }) => {
	const c = Math.sqrt(a * a + b * b);
	let h = Math.atan2(b, a) * 180 / Math.PI;
	if (h < 0) h += 360;
	if (c <= HUE_EPSILON) return {
		l,
		c: 0,
		h: 0
	};
	return {
		l,
		c,
		h
	};
};
/**
* Parses a CSS color string into a format-specific, input-friendly object.
*
* @param input - CSS Color 3 or CSS Color 4 color string.
* @returns Parsed color values with format and parsing metadata.
*/
const stringInputToObject = (input) => {
	const color = String(input).trim().toLowerCase();
	if (isColorName(color)) return Object.assign(getRGBFromName(color), {
		a: 1,
		format: "rgb",
		ok: true
	});
	if (isNonColor(color)) return {
		r: 0,
		g: 0,
		b: 0,
		a: color === "transparent" ? 0 : 1,
		format: "rgb",
		ok: true
	};
	let [, m1, m2, m3, m4] = matchers.rgb.exec(color) || [];
	if (m1 && m2 && m3) return {
		r: m1,
		g: m2,
		b: m3,
		a: m4 !== void 0 ? m4 : 1,
		format: "rgb",
		ok: true
	};
	[, m1, m2, m3, m4] = matchers.hsl.exec(color) || [];
	if (m1 && m2 && m3) return {
		h: m1,
		s: m2,
		l: m3,
		a: m4 !== void 0 ? m4 : 1,
		format: "hsl",
		ok: true
	};
	[, m1, m2, m3, m4] = matchers.hsv.exec(color) || [];
	if (m1 && m2 && m3) return {
		h: m1,
		s: m2,
		v: m3,
		a: m4 !== void 0 ? m4 : 1,
		format: "hsv",
		ok: true
	};
	[, m1, m2, m3, m4] = matchers.hwb.exec(color) || [];
	if (m1 && m2 && m3) return {
		h: m1,
		w: m2,
		b: m3,
		a: m4 !== void 0 ? m4 : 1,
		format: "hwb",
		ok: true
	};
	[, m1, m2, m3, m4] = matchers.hex8.exec(color) || [];
	if (m1 && m2 && m3 && m4) return {
		r: parseIntFromHex(m1),
		g: parseIntFromHex(m2),
		b: parseIntFromHex(m3),
		a: convertHexToDecimal(m4),
		format: "hex",
		ok: true
	};
	[, m1, m2, m3] = matchers.hex6.exec(color) || [];
	if (m1 && m2 && m3) return {
		r: parseIntFromHex(m1),
		g: parseIntFromHex(m2),
		b: parseIntFromHex(m3),
		a: 1,
		format: "hex",
		ok: true
	};
	[, m1, m2, m3, m4] = matchers.hex4.exec(color) || [];
	if (m1 && m2 && m3 && m4) return {
		r: parseIntFromHex(m1 + m1),
		g: parseIntFromHex(m2 + m2),
		b: parseIntFromHex(m3 + m3),
		a: convertHexToDecimal(m4 + m4),
		format: "hex",
		ok: true
	};
	[, m1, m2, m3] = matchers.hex3.exec(color) || [];
	if (m1 && m2 && m3) return {
		r: parseIntFromHex(m1 + m1),
		g: parseIntFromHex(m2 + m2),
		b: parseIntFromHex(m3 + m3),
		a: 1,
		format: "hex",
		ok: true
	};
	const lab = matchers.lab.exec(color);
	if (lab) {
		const [, l, a, b, alpha] = lab;
		return {
			l,
			a,
			b,
			alpha: alpha ?? 1,
			format: "lab",
			ok: true
		};
	}
	const lch = matchers.lch.exec(color);
	if (lch) {
		const [, l, c, h, alpha] = lch;
		return {
			l,
			c,
			h,
			alpha: alpha ?? 1,
			format: "lch",
			ok: true
		};
	}
	const oklab = matchers.oklab.exec(color);
	if (oklab) {
		const [, l, a, b, alpha] = oklab;
		return {
			l,
			a,
			b,
			alpha: alpha ?? 1,
			format: "oklab",
			ok: true
		};
	}
	const oklch = matchers.oklch.exec(color);
	if (oklch) {
		const [, l, c, h, alpha] = oklch;
		return {
			l,
			c,
			h,
			alpha: alpha ?? 1,
			format: "oklch",
			ok: true
		};
	}
	return {
		r: 0,
		g: 0,
		b: 0,
		a: 1,
		format: "rgb",
		ok: !input ? true : false
	};
};
/**
* Normalizes and bounds RGB input values.
*
* @param r - Red value in `[0, 255]` or percentage syntax.
* @param g - Green value in `[0, 255]` or percentage syntax.
* @param b - Blue value in `[0, 255]` or percentage syntax.
* @returns RGB channels in `[0, 1]`.
*/
const rgbToRgb = (r, g, b) => {
	return {
		r: bound01(r, 255),
		g: bound01(g, 255),
		b: bound01(b, 255)
	};
};
/**
* Converts a linear-light sRGB channel to gamma-encoded `[0, 1]`.
*
* @param channel - Linear-light channel value.
* @returns Gamma-encoded sRGB channel value.
*
* @see https://www.w3.org/TR/css-color-4/#color-conversion-code
*/
const linearToSrgb = (channel) => {
	return channel <= .0031308 ? channel * 12.92 : 1.055 * channel ** (1 / 2.4) - .055;
};
/**
* Converts OKLab to gamma-encoded normalized sRGB. Values outside the sRGB
* gamut are clamped to the nearest sRGB boundary.
*
* @param color - OKLab values, with `l` in `[0, 1]`.
* @returns Clamped, gamma-encoded normalized RGB channels.
*
* @see https://bottosson.github.io/posts/oklab/
* @see https://www.w3.org/TR/css-color-4/#color-conversion-code
*/
const oklabToRgb = ({ l, a, b }) => {
	const lRoot = l + .3963377774 * a + .2158037573 * b;
	const mRoot = l - .1055613458 * a - .0638541728 * b;
	const sRoot = l - .0894841775 * a - 1.291485548 * b;
	const L = lRoot ** 3;
	const M = mRoot ** 3;
	const S = sRoot ** 3;
	return {
		r: clamp01(linearToSrgb(4.0767416621 * L - 3.3077115913 * M + .2309699292 * S)),
		g: clamp01(linearToSrgb(-1.2684380046 * L + 2.6097574011 * M - .3413193965 * S)),
		b: clamp01(linearToSrgb(-.0041960863 * L - .7034186147 * M + 1.707614701 * S))
	};
};
/**
* Converts OKLCH to OKLab.
*
* @param color - OKLCH values, with hue in degrees.
* @returns OKLab values, with `l` in `[0, 1]`.
*
* @see https://www.w3.org/TR/css-color-4/#lch-to-lab
*/
const oklchToOklab = ({ l, c, h }) => {
	const angle = h * Math.PI / 180;
	return {
		l,
		a: c * Math.cos(angle),
		b: c * Math.sin(angle)
	};
};
/** D50 reference white used by CIE Lab. */
const D50 = [
	.3457 / .3585,
	1,
	.2958 / .3585
];
/** Bradford chromatic adaptation from D50 to D65. */
const D50_TO_D65 = [
	[
		.955473421488075,
		-.02309845494876471,
		.06325924320057072
	],
	[
		-.0283697093338637,
		1.0099953980813041,
		.021041441191917323
	],
	[
		.012314014864481998,
		-.020507649298898964,
		1.330365926242124
	]
];
/** XYZ (D65) to linear-light sRGB. */
const XYZ_TO_SRGB = [
	[
		3.2409699419045226,
		-1.537383177570094,
		-.4986107602930034
	],
	[
		-.9692436362808796,
		1.8759675015077202,
		.04155505740717559
	],
	[
		.05563007969699366,
		-.20397695888897652,
		1.0569715142428786
	]
];
/** CIE Lab linear-light threshold. */
const EPSILON = 216 / 24389;
/** CIE Lab linear-light slope constant. */
const KAPPA = 24389 / 27;
/**
* Multiplies a three-component column vector by a 3x3 matrix.
*
* @param matrix - Row-major 3x3 matrix.
* @param vector - Three-component vector.
* @returns Transformed three-component vector.
*/
const multiply = (matrix, vector) => matrix.map((row) => row.reduce((sum, coefficient, index) => sum + coefficient * vector[index], 0));
/**
* Converts CIE Lab (D50) to gamma-encoded normalized sRGB. Values outside the
* sRGB gamut are clamped to the nearest sRGB boundary.
*
* @param color - CIE Lab values, with `l` in `[0, 100]`.
* @returns Clamped, gamma-encoded normalized RGB channels.
*
* @see https://www.w3.org/TR/css-color-4/#color-conversion-code
*/
const labToRgb = ({ l, a, b }) => {
	const lightness116 = l / 116;
	const a500 = a / 500;
	const b200 = b / 200;
	const fY = lightness116 + 16 / 116;
	const fX = fY + a500;
	const fZ = fY - b200;
	const xyzD50 = [
		fX ** 3 > EPSILON ? fX ** 3 : (lightness116 + a500) * (116 / KAPPA),
		l > KAPPA * EPSILON ? ((l + 16) / 116) ** 3 : l / KAPPA,
		fZ ** 3 > EPSILON ? fZ ** 3 : (lightness116 - b200) * (116 / KAPPA)
	].map((value, index) => value * D50[index]);
	const xyzD65 = multiply(D50_TO_D65, xyzD50);
	const linear = multiply(XYZ_TO_SRGB, xyzD65);
	return {
		r: clamp01(linearToSrgb(linear[0])),
		g: clamp01(linearToSrgb(linear[1])),
		b: clamp01(linearToSrgb(linear[2]))
	};
};
/**
* Converts CIE LCH to CIE Lab.
*
* @param color - CIE LCH values, with hue in degrees.
* @returns CIE Lab values, with `l` in `[0, 100]`.
*
* @see https://www.w3.org/TR/css-color-4/#lch-to-lab
*/
const lchToLab = ({ l, c, h }) => {
	const angle = h * Math.PI / 180;
	return {
		l,
		a: c * Math.cos(angle),
		b: c * Math.sin(angle)
	};
};
/**
* Parses a CSS Color 4 OKLab/OKLCH component. Percentages are converted using
* the component's percentage reference range.
*
* @param value - Number or percentage.
* @param reference - Absolute value represented by `100%`.
* @returns Numeric component value.
*
* @see https://www.w3.org/TR/css-color-4/#specifying-oklab-oklch
*/
const parseOKComponent = (value, reference = 1) => {
	const input = `${value}`;
	return input.endsWith("%") ? Number.parseFloat(input) / 100 * reference : Number.parseFloat(input);
};
/**
* Parses a CSS `<hue>` value and normalizes it to degrees in `[0, 360)`.
*
* @param value - Number of degrees or a CSS angle.
* @returns Hue angle in degrees in `[0, 360)`.
*
* @see https://www.w3.org/TR/css-color-4/#typedef-hue
*/
const parseCSSAngle = (value) => {
	const input = `${value}`.trim().toLowerCase();
	const amount = Number.parseFloat(input);
	let degrees = amount;
	if (input.endsWith("turn")) degrees = amount * 360;
	else if (input.endsWith("grad")) degrees = amount * .9;
	else if (input.endsWith("rad")) degrees = amount * 180 / Math.PI;
	return (degrees % 360 + 360) % 360;
};
/**
* Given a string or object, convert that input to RGB
*
* Possible string inputs:
* ```
* "red"
* "#f00" or "f00"
* "#ff0000" or "ff0000"
* "#ff000000" or "ff000000" // CSS4 Module
* "rgb 255 0 0" or "rgb (255, 0, 0)"
* "rgb 1.0 0 0" or "rgb (1, 0, 0)"
* "rgba(255, 0, 0, 1)" or "rgba 255, 0, 0, 1"
* "rgba(1.0, 0, 0, 1)" or "rgba 1.0, 0, 0, 1"
* "rgb(255 0 0 / 10%)" or "rgb 255 0 0 0.1" // CSS4 Module
* "hsl(0, 100%, 50%)" or "hsl 0 100% 50%"
* "hsla(0, 100%, 50%, 1)" or "hsla 0 100% 50%, 1"
* "hsl(0deg 100% 50% / 50%)" or "hsl 0 100 50 50" // CSS4 Module
* "hsv(0, 100%, 100%)" or "hsv 0 100% 100%"
* "hsva(0, 100%, 100%, 0.1)" or "hsva 0 100% 100% 0.1"
* "hsv(0deg 100% 100% / 10%)" or "hsv 0 100 100 0.1" // CSS4 Module
* "hwb(0deg, 100%, 100%, 100%)" or "hwb 0 100% 100% 0.1" // CSS4 Module
* "oklab(0.5 0.1 -0.1)" or "oklab(50% 25% -25% / 50%)" // CSS Color 4
* "oklch(0.5 0.1 30deg)" or "oklch(50% 25% 30 / 50%)" // CSS Color 4
* "lab(50 10 -10)" or "lab(50% 8% -8% / 50%)" // CSS Color 4
* "lch(50 20 30deg)" or "lch(50% 13.33% 30 / 50%)" // CSS Color 4
* ```
*/
/**
* Resolves alpha from either CSS Color 4 `alpha` metadata or legacy `a` data.
*
* @param color - Parsed color object or arbitrary input.
* @returns Alpha in `[0, 1]`, defaulting to `1`.
*/
const resolveAlpha = (color) => {
	if (typeof color !== "object" || color === null) return 1;
	const source = color;
	const rawAlpha = "alpha" in source ? source.alpha : source.a;
	if (!isValidCSSUnit(rawAlpha)) return 1;
	let alpha = rawAlpha;
	if (isPercentage(alpha) || parseFloat(`${alpha}`) > 1) alpha = bound01(alpha, 100);
	return boundAlpha(alpha);
};
/**
* Combines normalized RGB channels with parsing metadata and alpha.
*
* @param rgb - Normalized RGB channels.
* @param format - Detected or configured color format.
* @param ok - Whether the input parsed successfully.
* @param color - Original input used to resolve alpha.
* @returns Normalized RGBA result with parsing metadata.
*/
const toRGBResult = (rgb, format, ok, color) => {
	return {
		...rgb,
		a: resolveAlpha(color),
		format,
		ok
	};
};
/**
* Converts any supported color input into canonical normalized RGBA data.
*
* @param input - CSS color string, color object, `Color` instance, or undefined.
* @returns Normalized RGBA result with format and parsing metadata.
*/
const inputToRGB = (input) => {
	let color = input;
	let ok = false;
	if (!color || typeof color === "string") {
		color = stringInputToObject(color);
		ok = color.ok || ok;
	}
	if (isColorType(color, {
		r: 0,
		g: 0,
		b: 0
	}) && isValidCSSUnit(color.r) && isValidCSSUnit(color.g) && isValidCSSUnit(color.b)) {
		if ([
			"format",
			"ok",
			"originalInput"
		].every((key) => key in color)) return { ...color };
		const { r, g, b } = color;
		const format = "format" in color ? color.format : "rgb";
		return toRGBResult(rgbToRgb(r, g, b), format, ok, color);
	}
	if (isColorType(color, {
		h: 0,
		s: 0,
		v: 0
	}) && isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.v)) {
		const { h, s, v } = color;
		return toRGBResult(hsvToRgb(bound01(h, 360), bound01(s, 100), bound01(v, 100)), "hsv", ok, color);
	}
	if (isColorType(color, {
		h: 0,
		s: 0,
		l: 0
	}) && isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.l)) {
		const { h, s, l } = color;
		return toRGBResult(hslToRgb(bound01(h, 360), bound01(s, 100), bound01(l, 100)), "hsl", ok, color);
	}
	if (isColorType(color, {
		h: 0,
		w: 0,
		b: 0
	}) && isValidCSSUnit(color.h) && isValidCSSUnit(color.w) && isValidCSSUnit(color.b)) {
		const { h, w, b } = color;
		return toRGBResult(hwbToRgb(bound01(h, 360), bound01(w, 100), bound01(b, 100)), "hwb", ok, color);
	}
	if (isColorType(color, {
		l: 0,
		a: 0,
		b: 0
	}) && "format" in color && color.format === "lab" && isValidCSSUnit(color.l) && isValidCSSUnit(color.a) && isValidCSSUnit(color.b)) {
		const { l, a, b } = color;
		return toRGBResult(labToRgb({
			l: Math.min(100, Math.max(0, parseOKComponent(l, 100))),
			a: parseOKComponent(a, 125),
			b: parseOKComponent(b, 125)
		}), "lab", ok, color);
	}
	if (isColorType(color, {
		l: 0,
		c: 0,
		h: 0
	}) && "format" in color && color.format === "lch" && isValidCSSUnit(color.l) && isValidCSSUnit(color.c) && isValidCSSUnit(color.h)) {
		const { l, c, h } = color;
		return toRGBResult(labToRgb(lchToLab({
			l: Math.min(100, Math.max(0, parseOKComponent(l, 100))),
			c: Math.max(0, parseOKComponent(c, 150)),
			h: parseCSSAngle(h)
		})), "lch", ok, color);
	}
	if (isColorType(color, {
		l: 0,
		a: 0,
		b: 0
	}) && isValidCSSUnit(color.l) && isValidCSSUnit(color.a) && isValidCSSUnit(color.b)) {
		const { l, a, b } = color;
		return toRGBResult(oklabToRgb({
			l: clamp01(parseOKComponent(l)),
			a: parseOKComponent(a, .4),
			b: parseOKComponent(b, .4)
		}), "oklab", ok, color);
	}
	if (isColorType(color, {
		l: 0,
		c: 0,
		h: 0
	}) && isValidCSSUnit(color.l) && isValidCSSUnit(color.c) && isValidCSSUnit(color.h)) {
		const { l, c, h } = color;
		return toRGBResult(oklabToRgb(oklchToOklab({
			l: clamp01(parseOKComponent(l)),
			c: Math.max(0, parseOKComponent(c, .4)),
			h: parseCSSAngle(h)
		})), "oklch", ok, color);
	}
	return toRGBResult({
		r: 0,
		g: 0,
		b: 0
	}, "rgb", ok, color);
};
/**
* Rounds a number to a fixed number of decimal places, retaining numeric
* trailing-zero omission in string output.
*
* @param value - Numeric value.
* @param decimals - Decimal places, defaults to `5`.
* @returns Rounded numeric value.
*/
const roundTo = (value, decimals = 5) => {
	const factor = 10 ** decimals;
	return Math.round((value + Number.EPSILON) * factor) / factor;
};
var version$1 = "2.0.2";
/**
* A mutable color value with parsing, conversion, formatting, and manipulation
* methods.
*
* Most manipulation methods mutate the instance and return it for chaining.
*
* @see https://github.com/bgrins/TinyColor
*/
var Color = class Color {
	/** Public parsing and conversion utilities retained for compatibility. */
	static matchers = matchers;
	static isOnePointZero = isOnePointZero;
	static isPercentage = isPercentage;
	static isValidCSSUnit = isValidCSSUnit;
	static isNonColor = isNonColor;
	static isColorName = isColorName;
	static isColorType = isColorType;
	static pad2 = pad2;
	static clamp01 = clamp01;
	static bound01 = bound01;
	static boundAlpha = boundAlpha;
	static getRGBFromName = getRGBFromName;
	static convertHexToDecimal = convertHexToDecimal;
	static convertDecimalToHex = convertDecimalToHex;
	static rgbToHsl = rgbToHsl;
	static rgbToHex = rgbToHex;
	static rgbToHsv = rgbToHsv;
	static rgbToHwb = rgbToHwb;
	static rgbaToHex = rgbaToHex;
	static hslToRgb = hsvToRgb;
	static hsvToRgb = hsvToRgb;
	static hueToRgb = hueToRgb;
	static hwbToRgb = hwbToRgb;
	static parseIntFromHex = parseIntFromHex;
	static stringInputToObject = stringInputToObject;
	static inputToRGB = inputToRGB;
	static roundPart = roundPart$2;
	static webColors = webColors;
	static nonColors = nonColors$1;
	static version = version$1;
	/** Red channel in `[0, 1]`. */
	r;
	/** Green channel in `[0, 1]`. */
	g;
	/** Blue channel in `[0, 1]`. */
	b;
	/** Alpha in `[0, 1]`. */
	a;
	/** Detected or configured color format. */
	format;
	/** Whether constructor input parsed successfully. */
	ok;
	/** Original constructor input. */
	originalInput;
	/**
	* Creates a `Color` from CSS syntax, a color object, or an existing color.
	*
	* @param input - Supported CSS color input, color object, or `Color`.
	* @param config - Optional output format used by `toString()`.
	*/
	constructor(input, config) {
		const configFormat = config && COLOR_FORMAT.includes(config) ? config : "";
		const { r, g, b, a, ok, format } = inputToRGB(input);
		this.originalInput = input;
		this.r = r;
		this.g = g;
		this.b = b;
		this.a = a;
		this.ok = ok;
		this.format = configFormat || format;
	}
	/**
	* Checks if the current input value is a valid colour.
	*
	* @returns Whether parsing succeeded.
	*/
	get isValid() {
		return this.ok;
	}
	/**
	* Checks if the current colour requires a light text colour.
	*
	* @returns Whether perceived brightness is below the dark threshold.
	*/
	get isDark() {
		return this.brightness < 120;
	}
	/**
	* Returns the perceived luminance of a colour.
	*
	* @returns WCAG relative luminance in `[0, 1]`.
	*
	* @see http://www.w3.org/TR/2008/REC-WCAG20-20081211/#relativeluminancedef
	*/
	get luminance() {
		const { r, g, b } = this;
		let R = 0;
		let G = 0;
		let B = 0;
		if (r <= .03928) R = r / 12.92;
		else R = ((r + .055) / 1.055) ** 2.4;
		if (g <= .03928) G = g / 12.92;
		else G = ((g + .055) / 1.055) ** 2.4;
		if (b <= .03928) B = b / 12.92;
		else B = ((b + .055) / 1.055) ** 2.4;
		return .2126 * R + .7152 * G + .0722 * B;
	}
	/**
	* Returns the perceived brightness of the colour.
	*
	* @returns Brightness in `[0, 255]`.
	*/
	get brightness() {
		const { r, g, b } = this.toRgb();
		return (r * 299 + g * 587 + b * 114) / 1e3;
	}
	/**
	* Returns the web colour name closest to the current colour.
	*
	* @returns Lowercase web-color name.
	*/
	get name() {
		const { r, g, b } = this.toRgb();
		let colorName = webColors[0][0];
		let closest = Number.POSITIVE_INFINITY;
		for (const [name, rgb] of webColors) {
			const distance = ((rgb.r - r) * .3) ** 2 + ((rgb.g - g) * .6) ** 2 + ((rgb.b - b) * .1) ** 2;
			if (distance < closest) {
				closest = distance;
				colorName = name;
			}
		}
		return colorName;
	}
	/**
	* Returns the colour as an RGBA object.
	*
	* @returns RGB channels in `[0, 255]` and alpha in `[0, 1]`.
	*/
	toRgb() {
		const { r, g, b, a } = this;
		return {
			r: roundPart$2(r * 255 * 100) / 100,
			g: roundPart$2(g * 255 * 100) / 100,
			b: roundPart$2(b * 255 * 100) / 100,
			a: roundPart$2(a * 100) / 100
		};
	}
	/**
	* Returns the RGBA values concatenated into a CSS3 Module string format.
	* * rgb(255,255,255)
	* * rgba(255,255,255,0.5)
	*
	* @deprecated Use `toRgbCSS4String()` for modern CSS output. This method is
	* kept for backwards compatibility in 2.0.0.
	*
	* @returns CSS Color 3 RGB string.
	*/
	toRgbString() {
		const { r, g, b, a } = this.toRgb();
		const R = roundPart$2(r);
		const G = roundPart$2(g);
		const B = roundPart$2(b);
		return a === 1 ? `rgb(${R}, ${G}, ${B})` : `rgba(${R}, ${G}, ${B}, ${a})`;
	}
	/**
	* Returns the RGBA values concatenated into a CSS4 Module string format.
	* * rgb(255 255 255)
	* * rgb(255 255 255 / 50%)
	*
	* @returns CSS Color 4 RGB string.
	*/
	toRgbCSS4String() {
		const { r, g, b, a } = this.toRgb();
		return `rgb(${roundPart$2(r)} ${roundPart$2(g)} ${roundPart$2(b)}${a === 1 ? "" : ` / ${roundPart$2(a * 100)}%`})`;
	}
	/**
	* Returns the hexadecimal value of the colour. When the parameter is *true*
	* it will find a 3 characters shorthand of the decimal value.
	*
	* @param allow3Char - Allow three-digit shorthand when possible.
	* @returns Hexadecimal RGB or RGBA digits without `#`.
	*/
	toHex(allow3Char) {
		const { r, g, b, a } = this;
		const R = roundPart$2(r * 255);
		const G = roundPart$2(g * 255);
		const B = roundPart$2(b * 255);
		const A = roundPart$2(a * 100) / 100;
		return A === 1 ? rgbToHex(R, G, B, allow3Char) : rgbaToHex(R, G, B, A, allow3Char);
	}
	/**
	* Returns the CSS valid hexadecimal value of the colour. When the parameter
	* is *true* it will find a three-character shorthand of the value.
	*
	* @param allow3Char - Allow three-digit shorthand when possible.
	* @returns CSS hexadecimal string.
	*/
	toHexString(allow3Char) {
		return `#${this.toHex(allow3Char)}`;
	}
	/**
	* Returns the HEX8 value of the colour.
	*
	* @param allow4Char - Allow four-digit shorthand when possible.
	* @returns Hexadecimal RGB or RGBA digits without `#`.
	*/
	toHex8(allow4Char) {
		const { r, g, b, a } = this;
		const R = roundPart$2(r * 255);
		const G = roundPart$2(g * 255);
		const B = roundPart$2(b * 255);
		const A = roundPart$2(a * 100) / 100;
		return A === 1 ? rgbToHex(R, G, B, allow4Char) : rgbaToHex(R, G, B, A, allow4Char);
	}
	/**
	* Returns the HEX8 value of the colour as a CSS hexadecimal string.
	*
	* @param allow4Char - Allow four-digit shorthand when possible.
	* @returns CSS hexadecimal string.
	*/
	toHex8String(allow4Char) {
		return `#${this.toHex8(allow4Char)}`;
	}
	/**
	* Returns the colour as a HSVA object.
	*
	* @returns HSV and alpha values in `[0, 1]`.
	*/
	toHsv() {
		const { r, g, b, a } = this;
		return rgbToHsva(r, g, b, a);
	}
	/**
	* Returns the colour as an HSLA object.
	*
	* @returns HSL and alpha values in `[0, 1]`.
	*/
	toHsl() {
		const { r, g, b, a } = this;
		return rgbToHsla(r, g, b, a);
	}
	/**
	* Returns the HSLA values concatenated into a CSS3 Module format string.
	* * `hsl(150, 100%, 50%)`
	* * `hsla(150, 100%, 50%, 0.5)`
	*
	* @deprecated Use `toHslCSS4String()` for modern CSS output. This method is
	* kept for backwards compatibility in 2.0.0.
	*
	* @returns CSS Color 3 HSL string.
	*/
	toHslString() {
		let { h, s, l, a } = this.toHsl();
		h = roundPart$2(h * 360);
		s = roundPart$2(s * 100);
		l = roundPart$2(l * 100);
		a = roundPart$2(a * 100) / 100;
		return a === 1 ? `hsl(${h}, ${s}%, ${l}%)` : `hsla(${h}, ${s}%, ${l}%, ${a})`;
	}
	/**
	* Returns the HSLA values concatenated into a CSS4 Module format string.
	* * `hsl(150deg 100% 50%)`
	* * `hsl(150deg 100% 50% / 50%)`
	*
	* @returns CSS Color 4 HSL string.
	*/
	toHslCSS4String() {
		let { h, s, l, a } = this.toHsl();
		h = roundPart$2(h * 360);
		s = roundPart$2(s * 100);
		l = roundPart$2(l * 100);
		a = roundPart$2(a * 100);
		const A = a < 100 ? ` / ${roundPart$2(a)}%` : "";
		return `hsl(${h}deg ${s}% ${l}%${A})`;
	}
	/**
	* Returns the colour as an HWBA object.
	*
	* @returns HWB and alpha values in `[0, 1]`.
	*/
	toHwb() {
		const { r, g, b, a } = this;
		return rgbToHwba(r, g, b, a);
	}
	/**
	* Returns the HWBA values concatenated into a string.
	*
	* @returns CSS Color 4 HWB string.
	*/
	toHwbString() {
		let { h, w, b, a } = this.toHwb();
		h = roundPart$2(h * 360);
		w = roundPart$2(w * 100);
		b = roundPart$2(b * 100);
		a = roundPart$2(a * 100);
		const A = a < 100 ? ` / ${roundPart$2(a)}%` : "";
		return `hwb(${h}deg ${w}% ${b}%${A})`;
	}
	/**
	* Returns the colour as an OKLab object with alpha.
	*
	* @returns OKLab values and alpha in CSS Color 4 units.
	*/
	toOklab() {
		const { r, g, b, a } = this;
		const oklab = rgbToOklab(r, g, b);
		return {
			l: oklab.l,
			a: oklab.a,
			b: oklab.b,
			alpha: a
		};
	}
	/**
	* Returns the colour as an OKLCH object with alpha.
	*
	* @returns OKLCH values in CSS Color 4 units and alpha in `[0, 1]`.
	*/
	toOklch() {
		const { a } = this;
		const oklch = oklabToOklch(rgbToOklab(this.r, this.g, this.b));
		return {
			l: oklch.l,
			c: oklch.c,
			h: oklch.h,
			alpha: a
		};
	}
	/**
	* Returns the OKLab values concatenated into a CSS Color 4 string.
	* * `oklab(0.5 0.1 -0.1)`
	* * `oklab(0.5 0.1 -0.1 / 50%)`
	*
	* @returns CSS Color 4 OKLab string.
	*/
	toOklabString() {
		const { l, a, b } = this.toOklab();
		const alpha = this.a;
		const A = alpha === 1 ? "" : ` / ${roundPart$2(alpha * 100)}%`;
		return `oklab(${roundTo(l)} ${roundTo(a)} ${roundTo(b)}${A})`;
	}
	/**
	* Returns the OKLCH values concatenated into a CSS Color 4 string.
	* * `oklch(0.5 0.1 30deg)`
	* * `oklch(0.5 0.1 30deg / 50%)`
	*
	* @returns CSS Color 4 OKLCH string.
	*/
	toOklchString() {
		const { l, c, h } = this.toOklch();
		const alpha = this.a;
		const A = alpha === 1 ? "" : ` / ${roundPart$2(alpha * 100)}%`;
		return `oklch(${roundTo(l)} ${roundTo(c)} ${roundTo(h)}deg${A})`;
	}
	/**
	* Returns the colour as a CIE Lab object with alpha.
	*
	* @returns CIE Lab values in CSS Color 4 units and alpha in `[0, 1]`.
	*/
	toLab() {
		const { r, g, b, a } = this;
		const lab = rgbToLab(r, g, b);
		return {
			l: lab.l,
			a: lab.a,
			b: lab.b,
			alpha: a
		};
	}
	/**
	* Returns the colour as a CIE LCH object with alpha.
	*
	* @returns CIE LCH values in CSS Color 4 units and alpha in `[0, 1]`.
	*/
	toLch() {
		const { a } = this;
		const lch = labToLch(rgbToLab(this.r, this.g, this.b));
		return {
			l: lch.l,
			c: lch.c,
			h: lch.h,
			alpha: a
		};
	}
	/**
	* Returns the CIE Lab values concatenated into a CSS Color 4 string.
	* * `lab(50 10 -10)`
	* * `lab(50 10 -10 / 0.5)`
	*
	* @returns CSS Color 4 CIE Lab string.
	*/
	toLabString() {
		const { l, a, b } = this.toLab();
		const alpha = roundTo(this.a, 5);
		const A = alpha === 1 ? "" : ` / ${alpha}`;
		return `lab(${roundTo(l)} ${roundTo(a)} ${roundTo(b)}${A})`;
	}
	/**
	* Returns the CIE LCH values concatenated into a CSS Color 4 string.
	* * `lch(50 20 30deg)`
	* * `lch(50 20 30deg / 0.5)`
	*
	* @returns CSS Color 4 CIE LCH string.
	*/
	toLchString() {
		const { l, c, h } = this.toLch();
		const alpha = roundTo(this.a, 5);
		const A = alpha === 1 ? "" : ` / ${alpha}`;
		return `lch(${roundTo(l)} ${roundTo(c)} ${roundTo(h)}deg${A})`;
	}
	/**
	* Sets the alpha value of the current colour.
	*
	* @param alpha - New alpha in `[0, 1]`; omitted values leave it unchanged.
	* @returns The current `Color` instance.
	*/
	setAlpha(alpha) {
		if (typeof alpha !== "number") return this;
		this.a = boundAlpha(alpha);
		return this;
	}
	/**
	* Saturate the colour with a given amount.
	*
	* @param amount - Saturation amount in `[0, 100]`.
	* @returns The current `Color` instance.
	*/
	saturate(amount) {
		if (typeof amount !== "number") return this;
		const { h, s, l } = this.toHsl();
		const { r, g, b } = hslToRgb(h, clamp01(s + amount / 100), l);
		this.r = r;
		this.g = g;
		this.b = b;
		return this;
	}
	/**
	* Desaturate the colour with a given amount.
	*
	* @param amount - Desaturation amount in `[0, 100]`.
	* @returns The current `Color` instance.
	*/
	desaturate(amount) {
		return typeof amount === "number" ? this.saturate(-amount) : this;
	}
	/**
	* Completely desaturates a colour into greyscale.
	* Same as calling `desaturate(100)`.
	*
	* @returns The current `Color` instance.
	*/
	greyscale() {
		return this.saturate(-100);
	}
	/**
	* Increase the colour lightness with a given amount.
	*
	* @param amount - Lightness amount in `[0, 100]`.
	* @returns The current `Color` instance.
	*/
	lighten(amount) {
		if (typeof amount !== "number") return this;
		const { h, s, l } = this.toHsl();
		const { r, g, b } = hslToRgb(h, s, clamp01(l + amount / 100));
		this.r = r;
		this.g = g;
		this.b = b;
		return this;
	}
	/**
	* Decrease the colour lightness with a given amount.
	*
	* @param amount - Darkness amount in `[0, 100]`.
	* @returns The current `Color` instance.
	*/
	darken(amount) {
		return typeof amount === "number" ? this.lighten(-amount) : this;
	}
	/**
	* Spin takes a positive or negative amount within [-360, 360] indicating the change of hue.
	* Values outside of this range will be wrapped into this range.
	*
	* @param amount - Hue rotation in degrees.
	* @returns The current `Color` instance.
	*/
	spin(amount) {
		if (typeof amount !== "number") return this;
		const { h, s, l } = this.toHsl();
		const { r, g, b } = hslToRgb(clamp01((h * 360 + amount) % 360 / 360), s, l);
		this.r = r;
		this.g = g;
		this.b = b;
		return this;
	}
	/**
	* Returns a clone of the current `Color` instance.
	*
	* @returns A new independent `Color`.
	*/
	clone() {
		return new Color(this);
	}
	/**
	* Returns the colour value in the most modern CSS Color 4 string format
	* supported for the current colour format.
	*
	* @param allowShort - Allow hexadecimal shorthand when the format is HEX.
	* @returns CSS Color 4 string for the configured format.
	*/
	toString(allowShort) {
		const { format } = this;
		if (format === "hex") return this.toHexString(allowShort);
		if (format === "hsl") return this.toHslCSS4String();
		if (format === "hwb") return this.toHwbString();
		if (format === "oklab") return this.toOklabString();
		if (format === "oklch") return this.toOklchString();
		if (format === "lab") return this.toLabString();
		if (format === "lch") return this.toLchString();
		return this.toRgbCSS4String();
	}
};
// src/ts/colorPalette.ts
/**
* Returns a color palette with a given set of parameters.
*
* @example
* new ColorPalette(0, 12, 10, 80);
* // => { hue: 0, hueSteps: 12, lightSteps: 10, saturation: 80, colors: Array<Color> }
*/
var ColorPalette = class {
	static Color = Color;
	hue;
	hueSteps;
	lightSteps;
	saturation;
	colors;
	/**
	* The `hue` parameter is optional, which would be set to 0.
	* * `args.hue` the starting Hue [0, 360]
	* * `args.hueSteps` Hue Steps Count [5, 24]
	* * `args.lightSteps` Lightness Steps Count [5, 12]
	* * `args.saturation` Saturation [0, 100]
	*/
	constructor(...args) {
		let hue = 0;
		let hueSteps = 12;
		let lightSteps = 10;
		let lightnessArray = [.5];
		let saturation = 100;
		if (args.length === 4) [hue, hueSteps, lightSteps, saturation] = args;
		else if (args.length === 3) [hue, hueSteps, lightSteps] = args;
		else if (args.length === 2) {
			[hueSteps, lightSteps] = args;
			if ([hueSteps, lightSteps].some((n) => n < 1)) throw TypeError("ColorPalette: the two minimum arguments must be numbers higher than 0.");
		}
		const colors = [];
		const hueStep = 360 / hueSteps;
		const half = Color.roundPart((lightSteps - (lightSteps % 2 ? 1 : 0)) / 2);
		const steps1To13 = [
			.25,
			.2,
			.15,
			.11,
			.09,
			.075
		];
		const lightSets = [
			[
				1,
				2,
				3
			],
			[4, 5],
			[6, 7],
			[8, 9],
			[10, 11],
			[12, 13]
		];
		const closestSet = lightSets.find((set) => set.includes(lightSteps));
		const lightStep = closestSet ? steps1To13[lightSets.indexOf(closestSet)] : 100 / (lightSteps + (lightSteps % 2 ? 0 : 1)) / 100;
		for (let i = 1; i < half + 1; i += 1) lightnessArray = [...lightnessArray, .5 + lightStep * i];
		for (let i = 1; i < lightSteps - half; i += 1) lightnessArray = [.5 - lightStep * i, ...lightnessArray];
		for (let i = 0; i < hueSteps; i += 1) {
			const currentHue = (hue + i * hueStep) % 360;
			lightnessArray.forEach((l) => {
				const newColor = new Color({
					h: currentHue,
					s: 100,
					l: l * 100
				});
				colors.push(saturation < 100 ? newColor.saturate(saturation - 100) : newColor);
			});
		}
		this.hue = hue;
		this.hueSteps = hueSteps;
		this.lightSteps = lightSteps;
		this.saturation = saturation;
		this.colors = colors;
	}
};
// src/ts/util/colorPickerLabels.ts
/** The labels presented to the user. */
const colorPickerLabels = {
	pickerLabel: "Colour Picker",
	appearanceLabel: "Colour Appearance",
	valueLabel: "Colour Value",
	toggleLabel: "Select Colour",
	presetsLabel: "Colour Presets",
	defaultsLabel: "Colour Defaults",
	formatLabel: "Format",
	alphaLabel: "Alpha",
	hexLabel: "Hexadecimal",
	hueLabel: "Hue",
	whitenessLabel: "Whiteness",
	blacknessLabel: "Blackness",
	saturationLabel: "Saturation",
	lightnessLabel: "Lightness",
	redLabel: "Red",
	greenLabel: "Green",
	blueLabel: "Blue",
	chromaLabel: "Chroma",
	aLabel: "Green-Red Axis",
	bLabel: "Blue-Yellow Axis",
	brightnessLabel: "Brightness"
};
// src/ts/util/colorNames.ts
/** A list of 17 color names used for WAI-ARIA compliance. */
const colorNames = [
	"white",
	"black",
	"grey",
	"red",
	"orange",
	"brown",
	"gold",
	"olive",
	"yellow",
	"lime",
	"green",
	"teal",
	"cyan",
	"blue",
	"violet",
	"magenta",
	"pink"
];
// src/ts/util/colorFormats.ts
/**
* The alpha channel component, shared by all the numeric color formats.
*
* The input holds a percentage, the color source object holds a `[0, 1]` value.
*/
const alphaComponent = {
	key: "alpha",
	source: "alpha",
	label: "alphaLabel",
	prefix: "A",
	min: 0,
	max: 100,
	step: "1",
	parse: 100,
	display: 100,
	precision: 0
};
/**
* Appends the alpha channel component to the color components of a format.
*
* The `RGB`, `HSL`, `HWB` and `HSV` color spaces use the `a` key for the alpha
* channel, the CSS Color 4 ones use the `alpha` key.
*
* @param components the color components of the format
* @param source the alpha channel key of the color source object
* @returns the color components with the alpha channel appended
*/
const withAlpha = (components, source = "alpha") => [...components, {
	...alphaComponent,
	source
}];
/**
* The configuration of every numeric color format supported by `ColorPicker`.
*
* The component values are read in the native units of the color space, so the
* parsed color source object is passed to `Color` without any normalization.
*/
const colorFormats = {
	rgb: {
		sourceFormat: "rgb",
		values: (color) => color.toRgb(),
		components: withAlpha([
			{
				key: "red",
				source: "r",
				label: "redLabel",
				prefix: "R",
				min: 0,
				max: 255,
				step: "1",
				parse: 1,
				display: 1,
				precision: 0
			},
			{
				key: "green",
				source: "g",
				label: "greenLabel",
				prefix: "G",
				min: 0,
				max: 255,
				step: "1",
				parse: 1,
				display: 1,
				precision: 0
			},
			{
				key: "blue",
				source: "b",
				label: "blueLabel",
				prefix: "B",
				min: 0,
				max: 255,
				step: "1",
				parse: 1,
				display: 1,
				precision: 0
			}
		], "a")
	},
	hsl: {
		sourceFormat: "hsl",
		values: (color) => color.toHsl(),
		components: withAlpha([
			{
				key: "hue",
				source: "h",
				label: "hueLabel",
				prefix: "H",
				min: 0,
				max: 360,
				step: "1",
				parse: 1,
				display: 360,
				precision: 0,
				unit: "°"
			},
			{
				key: "saturation",
				source: "s",
				label: "saturationLabel",
				prefix: "S",
				min: 0,
				max: 100,
				step: "1",
				parse: 1,
				display: 100,
				precision: 0,
				unit: "%"
			},
			{
				key: "lightness",
				source: "l",
				label: "lightnessLabel",
				prefix: "L",
				min: 0,
				max: 100,
				step: "1",
				parse: 1,
				display: 100,
				precision: 0,
				unit: "%"
			}
		], "a")
	},
	hwb: {
		sourceFormat: "hwb",
		values: (color) => color.toHwb(),
		components: withAlpha([
			{
				key: "hue",
				source: "h",
				label: "hueLabel",
				prefix: "H",
				min: 0,
				max: 360,
				step: "1",
				parse: 1,
				display: 360,
				precision: 0,
				unit: "°"
			},
			{
				key: "whiteness",
				source: "w",
				label: "whitenessLabel",
				prefix: "W",
				min: 0,
				max: 100,
				step: "1",
				parse: 1,
				display: 100,
				precision: 0,
				unit: "%"
			},
			{
				key: "blackness",
				source: "b",
				label: "blacknessLabel",
				prefix: "B",
				min: 0,
				max: 100,
				step: "1",
				parse: 1,
				display: 100,
				precision: 0,
				unit: "%"
			}
		], "a")
	},
	hsv: {
		sourceFormat: "hsv",
		values: (color) => color.toHsv(),
		components: withAlpha([
			{
				key: "hue",
				source: "h",
				label: "hueLabel",
				prefix: "H",
				min: 0,
				max: 360,
				step: "1",
				parse: 1,
				display: 360,
				precision: 0,
				unit: "°"
			},
			{
				key: "saturation",
				source: "s",
				label: "saturationLabel",
				prefix: "S",
				min: 0,
				max: 100,
				step: "1",
				parse: 1,
				display: 100,
				precision: 0,
				unit: "%"
			},
			{
				key: "brightness",
				source: "v",
				label: "brightnessLabel",
				prefix: "V",
				min: 0,
				max: 100,
				step: "1",
				parse: 1,
				display: 100,
				precision: 0,
				unit: "%"
			}
		], "a")
	},
	lab: {
		sourceFormat: "lab",
		values: (color) => color.toLab(),
		components: withAlpha([
			{
				key: "lightness",
				source: "l",
				label: "lightnessLabel",
				prefix: "L",
				min: 0,
				max: 100,
				step: "0.1",
				parse: 1,
				display: 1,
				precision: 2
			},
			{
				key: "a",
				source: "a",
				label: "aLabel",
				prefix: "A",
				min: -125,
				max: 125,
				step: "0.1",
				parse: 1,
				display: 1,
				precision: 2
			},
			{
				key: "b",
				source: "b",
				label: "bLabel",
				prefix: "B",
				min: -125,
				max: 125,
				step: "0.1",
				parse: 1,
				display: 1,
				precision: 2
			}
		])
	},
	lch: {
		sourceFormat: "lch",
		values: (color) => color.toLch(),
		components: withAlpha([
			{
				key: "lightness",
				source: "l",
				label: "lightnessLabel",
				prefix: "L",
				min: 0,
				max: 100,
				step: "0.1",
				parse: 1,
				display: 1,
				precision: 2
			},
			{
				key: "chroma",
				source: "c",
				label: "chromaLabel",
				prefix: "C",
				min: 0,
				max: 150,
				step: "0.1",
				parse: 1,
				display: 1,
				precision: 2
			},
			{
				key: "hue",
				source: "h",
				label: "hueLabel",
				prefix: "H",
				min: 0,
				max: 360,
				step: "0.1",
				parse: 1,
				display: 1,
				precision: 2,
				unit: "°"
			}
		])
	},
	oklab: {
		sourceFormat: "oklab",
		values: (color) => color.toOklab(),
		components: withAlpha([
			{
				key: "lightness",
				source: "l",
				label: "lightnessLabel",
				prefix: "L",
				min: 0,
				max: 1,
				step: "0.01",
				parse: 1,
				display: 1,
				precision: 4
			},
			{
				key: "a",
				source: "a",
				label: "aLabel",
				prefix: "A",
				min: -.4,
				max: .4,
				step: "0.01",
				parse: 1,
				display: 1,
				precision: 4
			},
			{
				key: "b",
				source: "b",
				label: "bLabel",
				prefix: "B",
				min: -.4,
				max: .4,
				step: "0.01",
				parse: 1,
				display: 1,
				precision: 4
			}
		])
	},
	oklch: {
		sourceFormat: "oklch",
		values: (color) => color.toOklch(),
		components: withAlpha([
			{
				key: "lightness",
				source: "l",
				label: "lightnessLabel",
				prefix: "L",
				min: 0,
				max: 1,
				step: "0.01",
				parse: 1,
				display: 1,
				precision: 4
			},
			{
				key: "chroma",
				source: "c",
				label: "chromaLabel",
				prefix: "C",
				min: 0,
				max: .4,
				step: "0.01",
				parse: 1,
				display: 1,
				precision: 4
			},
			{
				key: "hue",
				source: "h",
				label: "hueLabel",
				prefix: "H",
				min: 0,
				max: 360,
				step: "0.01",
				parse: 1,
				display: 1,
				precision: 2,
				unit: "°"
			}
		])
	}
};
// src/ts/util/roundValue.ts
/**
* Rounds a value to a given number of decimals.
*
* @param value the value to round
* @param precision the number of decimals, zero rounds to an integer
* @returns the rounded value
*/
const roundValue = (value, precision) => precision ? Number(value.toFixed(precision)) : Color.roundPart(value);
// src/ts/util/getHue.ts
/**
* Returns a normalized hue in degrees, in the `[0, 360)` range.
*
* The color space conversions may return a hue of `360` for the colors with a
* `0` degrees hue, the value is wrapped around to keep it in range.
*
* @param h the normalized hue, in the `[0, 1]` range
* @returns the hue in degrees
*/
const getHue = (h) => {
	const degrees = roundValue(h * 360, 5);
	return degrees >= 360 ? 0 : degrees;
};
// src/ts/util/getAppearance.ts
const { roundPart: roundPart$1 } = Color;
/**
* Returns the colour appearance, usually the closest colour name for the given
* colour components.
*
* The HSV and the HSL components are passed in, the colour conversions are
* expensive and the components are needed by the caller anyway.
*
* @param colorLabels the translated colour names
* @param hsv the HSV components of the colour
* @param hsl the HSL components of the colour
* @param format the current colour format
* @returns the colour appearance
*/
const getAppearance = (colorLabels, hsv, hsl, format) => {
	const hue = roundPart$1(getHue(hsl.h));
	const saturationSource = format === "hsl" ? hsl.s : hsv.s;
	const saturation = roundPart$1(saturationSource * 100);
	const lightness = roundPart$1(hsl.l * 100);
	const hsvl = hsv.v * 100;
	let colorName = "black";
	/* istanbul ignore else */
	if (lightness === 100 && saturation === 0) colorName = colorLabels.white;
	else if (lightness === 0) colorName = colorLabels.black;
	else if (saturation === 0) colorName = colorLabels.grey;
	else if (hue < 15 || hue >= 345) colorName = colorLabels.red;
	else if (hue >= 15 && hue < 45) colorName = hsvl > 80 && saturation > 80 ? colorLabels.orange : colorLabels.brown;
	else if (hue >= 45 && hue < 75) {
		const isGold = hue > 46 && hue < 54 && hsvl < 80 && saturation > 90;
		const isOlive = hue >= 54 && hue < 75 && hsvl < 80;
		colorName = isGold ? colorLabels.gold : colorLabels.yellow;
		colorName = isOlive ? colorLabels.olive : colorName;
	} else if (hue >= 75 && hue < 155) colorName = hsvl < 68 ? colorLabels.green : colorLabels.lime;
	else if (hue >= 155 && hue < 175) colorName = colorLabels.teal;
	else if (hue >= 175 && hue < 195) colorName = colorLabels.cyan;
	else if (hue >= 195 && hue < 255) colorName = colorLabels.blue;
	else if (hue >= 255 && hue < 270) colorName = colorLabels.violet;
	else if (hue >= 270 && hue < 295) colorName = colorLabels.magenta;
	else if (hue >= 295 && hue < 345) colorName = colorLabels.pink;
	return colorName;
};
// src/ts/util/getColorLabel.ts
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
const getColorLabel = (format, config, values) => {
	if (!config || !values) return "";
	const parts = config.components.filter((c) => c.key !== "alpha").map((c) => {
		return `${roundValue((values[c.source] ?? 0) * c.display, c.precision)}${c.unit || ""}`;
	});
	return `${format.toUpperCase()}: ${parts.join(", ")}`;
};
// src/ts/util/getColorString.ts
/**
* Returns the value of a color in the given color format.
*
* The hexadecimal format allows the three characters shorthand, the other
* formats use the CSS Color 4 Module syntax.
*
* @param color the color to serialize
* @param format the color format
* @returns the serialized color value
*/
const getColorString = (color, format) => {
	switch (format) {
		case "hex": return color.toHexString(true);
		case "hsl": return color.toHslCSS4String();
		case "hwb": return color.toHwbString();
		case "hsv": {
			const { h, s, v, a } = color.toHsv();
			return `hsv(${Color.roundPart(h * 360)} ${Color.roundPart(s * 100)}% ${Color.roundPart(v * 100)}%${a === 1 ? "" : ` / ${Color.roundPart(a * 100)}%`})`;
		}
		case "lab": return color.toLabString();
		case "lch": return color.toLchString();
		case "oklab": return color.toOklabString();
		case "oklch": return color.toOklchString();
		default: return color.toRgbCSS4String();
	}
};
// src/ts/util/isValidJSON.ts
/**
* Check if a string is valid JSON string.
*
* @param str the string input
* @returns the query result
*/
const isValidJSON = (str) => {
	/* istanbul ignore next */
	if (!isString(str)) return false;
	try {
		JSON.parse(str);
	} catch {
		return false;
	}
	return true;
};
// src/ts/util/vHidden.ts
const vHidden = "v-hidden";
// src/ts/util/getColorForm.ts
/** The hexadecimal value component, the only text input of the color form. */
const hexComponent = {
	key: "hex",
	label: "hexLabel",
	prefix: "#",
	type: "text",
	min: 0,
	max: 100,
	step: "1",
	parse: 1,
	display: 1,
	precision: 0
};
/**
* Returns the color form for `ColorPicker`.
*
* @param self the `ColorPicker` instance
* @returns a new `<div>` element with color component `<input>`
*/
const getColorForm = (self) => {
	const { format, id, componentLabels } = self;
	const colorForm = createElement({
		tagName: "div",
		className: `color-form ${format}`
	});
	const config = colorFormats[format];
	(format === "hex" || !config ? [hexComponent] : config.components).forEach((c) => {
		const cID = `color_${format}_${c.key}_${id}`;
		const formatLabel = componentLabels[c.label];
		const cInputLabel = createElement({ tagName: "label" });
		setAttribute(cInputLabel, "for", cID);
		cInputLabel.append(createElement({
			tagName: "span",
			ariaHidden: "true",
			innerText: `${c.prefix}:`
		}), createElement({
			tagName: "span",
			className: vHidden,
			innerText: formatLabel
		}));
		const cInput = createElement({
			tagName: "input",
			id: cID,
			type: c.type || "number",
			value: c.key === "alpha" ? "100" : "0",
			className: `color-input ${c.key}`,
			autocomplete: "off",
			spellcheck: false
		});
		ObjectAssign(cInput, {
			min: `${c.min}`,
			max: `${c.max}`,
			step: c.step
		});
		colorForm.append(cInputLabel, cInput);
	});
	return colorForm;
};
// src/ts/util/getColorControls.ts
/**
* Returns all color controls for `ColorPicker`.
*
* @param self the `ColorPicker` instance
* @returns color controls
*/
const getColorControls = (self) => {
	const { format, componentLabels } = self;
	const { hueLabel, alphaLabel, lightnessLabel, saturationLabel, whitenessLabel, blacknessLabel, brightnessLabel } = componentLabels;
	const max1 = format === "hsl" ? 360 : 100;
	const max2 = format === "hsl" ? 100 : 360;
	const max3 = 100;
	let ctrl1Label = format === "hsl" ? `${hueLabel} & ${lightnessLabel}` : `${lightnessLabel} & ${saturationLabel}`;
	ctrl1Label = format === "hwb" ? `${whitenessLabel} & ${blacknessLabel}` : ctrl1Label;
	ctrl1Label = format === "hsv" ? `${brightnessLabel} & ${saturationLabel}` : ctrl1Label;
	const ctrl2Label = format === "hsl" ? `${saturationLabel}` : `${hueLabel}`;
	const colorControls = createElement({
		tagName: "div",
		className: `color-controls ${format}`
	});
	const colorPointer = "color-pointer";
	const colorSlider = "color-slider";
	[
		{
			i: 1,
			c: colorPointer,
			l: ctrl1Label,
			min: 0,
			max: max1
		},
		{
			i: 2,
			c: colorSlider,
			l: ctrl2Label,
			min: 0,
			max: max2
		},
		{
			i: 3,
			c: colorSlider,
			l: alphaLabel,
			min: 0,
			max: max3
		}
	].forEach((template) => {
		const { i, c, l, min, max } = template;
		const control = createElement({
			tagName: "div",
			className: "color-control",
			role: "presentation"
		});
		control.append(createElement({
			tagName: "div",
			className: `visual-control visual-control${i} cp-touch`
		}));
		const knob = createElement({
			tagName: "div",
			className: `${c} knob cp-touch`,
			ariaLive: "polite",
			ariaLabel: l,
			role: "slider",
			tabIndex: 0,
			ariaValueMin: `${min}`,
			ariaValueMax: `${max}`
		});
		control.append(knob);
		colorControls.append(control);
	});
	return colorControls;
};
// src/ts/util/getColorMenu.ts
/**
* Returns a color-defaults with given values and class.
*/
const getColorMenu = (self, colorsSource, menuClass) => {
	const { format, componentLabels } = self;
	const { defaultsLabel, presetsLabel } = componentLabels;
	const isOptionsMenu = menuClass === "color-options";
	const isPalette = colorsSource instanceof ColorPalette;
	const menuLabel = isOptionsMenu ? presetsLabel : defaultsLabel;
	const colorsArray = isPalette ? colorsSource.colors : colorsSource;
	const colorsCount = colorsArray.length;
	const { lightSteps } = isPalette ? colorsSource : { lightSteps: null };
	const fit = lightSteps || [9, 10].find((x) => colorsCount >= x * 2 && !(colorsCount % x)) || 5;
	const isMultiLine = isOptionsMenu && colorsCount > fit;
	let rowCountHover = 2;
	rowCountHover = isMultiLine && colorsCount > fit * 2 ? 3 : rowCountHover;
	rowCountHover = isMultiLine && colorsCount > fit * 3 ? 4 : rowCountHover;
	rowCountHover = isMultiLine && colorsCount > fit * 4 ? 5 : rowCountHover;
	const rowCount = rowCountHover - (colorsCount <= fit * 3 ? 1 : 2);
	const isScrollable = isMultiLine && colorsCount > rowCount * fit;
	let finalClass = `${menuClass} cp-list`;
	finalClass += isScrollable ? " scrollable" : "";
	finalClass += isMultiLine ? " multiline" : "";
	const gap = isMultiLine ? "1px" : "0.25rem";
	let optionSize = isMultiLine ? 1.75 : 2;
	optionSize = fit > 5 && isMultiLine ? 1.5 : optionSize;
	const menuHeight = `${rowCount * optionSize}rem`;
	const menuHeightHover = `calc(${rowCountHover} * ${optionSize}rem + ${rowCountHover - 1} * ${gap})`;
	const menu = createElement({
		tagName: "ul",
		className: finalClass,
		role: "listbox",
		ariaLabel: menuLabel
	});
	if (isScrollable) setElementStyle(menu, {
		"--grid-item-size": `${optionSize}rem`,
		"--grid-fit": `${fit}`,
		"--grid-gap": gap,
		"--grid-height": menuHeight,
		"--grid-hover-height": menuHeightHover
	});
	colorsArray.forEach((x) => {
		let [value, label] = typeof x === "string" ? x.trim().split(":") : [];
		if (x instanceof Color) {
			value = x.toHexString();
			label = value;
		}
		const color = new Color(x instanceof Color ? x : value, format);
		const isActive = getColorString(color, format) === getColorString(self.color, format);
		const option = createElement({
			tagName: "li",
			className: `color-option cp-plain${isActive ? " active" : ""}`,
			innerText: `${label || value}`,
			tabIndex: 0,
			role: "option",
			ariaSelected: isActive ? "true" : "false"
		});
		setAttribute(option, "data-value", `${value}`);
		if (isOptionsMenu) setElementStyle(option, { backgroundColor: value });
		menu.append(option);
	});
	return menu;
};
// src/ts/util/setMarkup.ts
/**
* Generate HTML markup and update instance properties.
*
* @param self
*/
const setMarkup = (self) => {
	const { input, parent, format, id, componentLabels, colorKeywords, colorPresets } = self;
	const colorValue = getAttribute(input, "value") || "#fff";
	const { nonColors } = Color;
	const { toggleLabel, pickerLabel, formatLabel, hexLabel } = componentLabels;
	self.color = new Color(nonColors.includes(colorValue) ? "#fff" : colorValue, format);
	const formatString = format === "hex" ? hexLabel : toUpperCase(format);
	const pickerBtn = createElement({
		id: `picker-btn-${id}`,
		tagName: "button",
		type: "button",
		className: "picker-toggle btn-appearance cp-plain cp-w-full",
		ariaExpanded: "false",
		ariaHasPopup: "true"
	});
	pickerBtn.append(createElement({
		tagName: "span",
		className: vHidden,
		innerText: `${pickerLabel}. ${formatLabel}: ${formatString}`
	}));
	const pickerDropdown = createElement({
		tagName: "div",
		className: "color-dropdown picker",
		role: "group",
		ariaLabelledBy: `picker-btn-${id}`
	});
	const colorControls = getColorControls(self);
	const colorForm = getColorForm(self);
	pickerDropdown.append(colorControls, colorForm);
	input.before(pickerBtn);
	parent.append(pickerDropdown);
	/* istanbul ignore else */
	if (colorKeywords || colorPresets) {
		const presetsDropdown = createElement({
			tagName: "div",
			className: "color-dropdown menu"
		});
		if (colorPresets) presetsDropdown.append(getColorMenu(self, colorPresets, "color-options"));
		/* istanbul ignore else */
		if (colorKeywords && colorKeywords.length) presetsDropdown.append(getColorMenu(self, colorKeywords, "color-defaults"));
		const presetsBtn = createElement({
			tagName: "button",
			type: "button",
			className: "menu-toggle btn-appearance cp-plain",
			tabIndex: -1,
			ariaExpanded: "false",
			ariaHasPopup: "true"
		});
		const xmlns = encodeURI("http://www.w3.org/2000/svg");
		const presetsIcon = createElementNS(xmlns, { tagName: "svg" });
		setAttribute(presetsIcon, "xmlns", xmlns);
		setAttribute(presetsIcon, "viewBox", "0 0 512 512");
		setAttribute(presetsIcon, ariaHidden, "true");
		const path = createElementNS(xmlns, { tagName: "path" });
		setAttribute(path, "d", "M98,158l157,156L411,158l27,27L255,368L71,185L98,158z");
		setAttribute(path, "fill", "#fff");
		presetsIcon.append(path);
		presetsBtn.append(createElement({
			tagName: "span",
			className: vHidden,
			innerText: `${toggleLabel}`
		}), presetsIcon);
		parent.append(presetsBtn, presetsDropdown);
	}
	/* istanbul ignore else */
	if (colorKeywords && nonColors.includes(colorValue)) self.value = colorValue;
	setAttribute(input, tabindex, "-1");
};
// package.json
var version = "3.1.0";
// src/ts/index.ts
const colorPickerString = "color-picker";
const colorPickerSelector = `[data-function="${colorPickerString}"]`;
const colorPickerParentSelector = `.${colorPickerString}`;
const colorPickerDefaults = {
	componentLabels: colorPickerLabels,
	colorLabels: colorNames,
	format: "rgb",
	colorPresets: false,
	colorKeywords: false
};
const { roundPart, nonColors } = Color;
const whiteGradient = "linear-gradient(rgb(255,255,255) 0%, rgb(255,255,255) 100%)";
const hueGradient = `linear-gradient(
      rgb(255,0,0) 0%, rgb(255,255,0) 16.67%,
      rgb(0,255,0) 33.33%, rgb(0,255,255) 50%,
      rgb(0,0,255) 66.67%, rgb(255,0,255) 83.33%,
      rgb(255,0,0) 100%)`;
const getColorPickerInstance = (element) => getInstance(element, colorPickerString);
const initColorPicker = (element) => new ColorPicker(element);
/**
* Add / remove `ColorPicker` main event listeners.
*/
const toggleEvents = (self, action) => {
	const fn = action ? on : off;
	const { input, pickerToggle, menuToggle } = self;
	fn(input, focusinEvent, self.showPicker);
	fn(pickerToggle, mouseclickEvent, self.togglePicker);
	/* istanbul ignore else */
	if (menuToggle) fn(menuToggle, mouseclickEvent, self.toggleMenu);
};
/**
* Add / remove `ColorPicker` event listeners active only when open.
*/
const toggleEventsOnShown = (self, action) => {
	const fn = action ? on : off;
	const { input, colorMenu, parent } = self;
	const doc = getDocument(input);
	const win = getWindow(doc);
	fn(self.controls, pointerdownEvent, self.pointerDown);
	self.controlKnobs.forEach((x) => fn(x, keydownEvent, self.handleKnobs));
	fn(win, scrollEvent, self.handleScroll);
	fn(win, resizeEvent, self.update);
	[input, ...self.inputs].forEach((x) => fn(x, changeEvent, self.changeHandler));
	/* istanbul ignore else */
	if (colorMenu) {
		fn(colorMenu, mouseclickEvent, self.menuClickHandler);
		fn(colorMenu, keydownEvent, self.menuKeyHandler);
	}
	fn(doc, pointermoveEvent, self.pointerMove);
	fn(doc, pointerupEvent, self.pointerUp);
	fn(parent, focusoutEvent, self.handleFocusOut);
	fn(doc, keyupEvent, self.handleDismiss);
};
/**
* Triggers the `ColorPicker` original event.
*/
const firePickerChange = (self) => {
	dispatchEvent(self.input, new CustomEvent("colorpicker.change"));
};
/**
* Hides a visible dropdown.
*/
const removePosition = (element) => {
	/* istanbul ignore else */
	if (element) ["bottom", "top"].forEach((x) => removeClass(element, x));
};
/**
* Shows a `ColorPicker` dropdown and close the curent open dropdown.
*/
const showDropdown = (self, dropdown) => {
	const { colorPicker, colorMenu, menuToggle, pickerToggle, parent } = self;
	const isPicker = dropdown === colorPicker;
	const openDropdown = isPicker ? colorMenu : colorPicker;
	const activeBtn = isPicker ? menuToggle : pickerToggle;
	const nextBtn = !isPicker ? menuToggle : pickerToggle;
	/* istanbul ignore else */
	if (!hasClass(parent, "open")) addClass(parent, "open");
	/* istanbul ignore else */
	if (openDropdown) {
		removeClass(openDropdown, "show");
		removePosition(openDropdown);
	}
	addClass(dropdown, "bottom");
	reflow(dropdown);
	addClass(dropdown, "show");
	if (isPicker) self.update();
	if (!self.isOpen) {
		toggleEventsOnShown(self, true);
		self.updateDropdownPosition();
		self.isOpen = true;
		setAttribute(self.input, tabindex, "0");
		/* istanbul ignore else */
		if (menuToggle) setAttribute(menuToggle, tabindex, "0");
	}
	setAttribute(nextBtn, ariaExpanded, "true");
	/* istanbul ignore else */
	if (activeBtn) setAttribute(activeBtn, ariaExpanded, "false");
};
/**
* Color Picker Web Component
*
* @see http://thednp.github.io/color-picker
*/
var ColorPicker = class {
	static Color = Color;
	static ColorPalette = ColorPalette;
	static getInstance = getColorPickerInstance;
	static init = initColorPicker;
	static selector = colorPickerSelector;
	static roundPart = roundPart;
	static setElementStyle = setElementStyle;
	static setAttribute = setAttribute;
	static getBoundingClientRect = getBoundingClientRect;
	static version = version;
	static colorNames = colorNames;
	static colorPickerLabels = colorPickerLabels;
	id;
	input;
	color;
	format = "rgb";
	parent;
	dragElement;
	isOpen = false;
	controlPositions;
	colorLabels = ObjectFromEntries(colorNames.map((c) => [c, c]));
	colorKeywords;
	colorPresets;
	componentLabels;
	pickerToggle;
	menuToggle;
	colorPicker;
	colorMenu;
	controls;
	inputs;
	controlKnobs;
	visuals;
	/**
	* The cached size of the visual controls.
	*
	* The size is read on show, on resize and on drag start, the hot paths use
	* the cached values, reading them forces a synchronous layout.
	*/
	visualSize = {
		width: 0,
		height: 0
	};
	/** The last applied backgrounds of the visual controls. */
	visualBackgrounds = [];
	/**
	* The cached position of the dragged control.
	*
	* The position is read on drag start and refreshed on scroll, reading it on
	* every pointer move forces a synchronous layout.
	*/
	dragPosition;
	/**
	* Returns a new `ColorPicker` instance. The target of this constructor
	* must be an `HTMLInputElement`.
	*
	* @param target the target `<input>` element
	* @param config instance options
	*/
	constructor(target, config) {
		const input = querySelector(target);
		if (typeof target === "undefined") throw new TypeError(`ColorPicker target not specified.`);
		if (!isHTMLElement(input)) {
			const targetLabel = typeof target === "string" ? target : target.tagName.toLowerCase();
			throw new TypeError(`ColorPicker target "${targetLabel}" cannot be found.`);
		}
		this.input = input;
		const parent = closest(input, colorPickerParentSelector);
		if (!parent) throw new TypeError("ColorPicker requires a specific markup to work.");
		this.parent = parent;
		this.id = getUID(input, colorPickerString);
		this.dragElement = void 0;
		this.isOpen = false;
		this.controlPositions = {
			c1x: 0,
			c1y: 0,
			c2y: 0,
			c3y: 0
		};
		this.colorKeywords = false;
		this.colorPresets = false;
		const { format, componentLabels, colorLabels, colorKeywords, colorPresets } = normalizeOptions(input, colorPickerDefaults, config || {});
		let translatedColorLabels = colorNames;
		/* istanbul ignore else */
		if (isArray(colorLabels) && colorLabels.length === 17) translatedColorLabels = colorLabels;
		else if (isString(colorLabels) && colorLabels.split(",").length === 17) translatedColorLabels = colorLabels.split(",");
		ObjectAssign(this.colorLabels, ObjectFromEntries(translatedColorLabels.map((c, i) => [colorNames[i], c])));
		const tempComponentLabels = isString(componentLabels) && isValidJSON(componentLabels) ? JSON.parse(componentLabels) : componentLabels;
		this.componentLabels = ObjectAssign({ ...colorPickerLabels }, tempComponentLabels);
		this.color = new Color(input.value || "#fff", format);
		this.format = format;
		if (isArray(colorKeywords) && colorKeywords.length) this.colorKeywords = colorKeywords;
		else if (isString(colorKeywords) && colorKeywords.length) this.colorKeywords = colorKeywords.split(",").map((x) => x.trim());
		if (isArray(colorPresets) && colorPresets.length) this.colorPresets = colorPresets;
		else if (colorPresets && isValidJSON(colorPresets)) {
			const { hue, hueSteps, lightSteps, saturation } = JSON.parse(colorPresets);
			this.colorPresets = new ColorPalette(hue, hueSteps, lightSteps, saturation);
		} else if (isString(colorPresets)) this.colorPresets = colorPresets.split(",").map((x) => x.trim());
		setMarkup(this);
		const [colorPicker, colorMenu] = getElementsByClassName("color-dropdown", parent);
		this.pickerToggle = querySelector(".picker-toggle", parent);
		this.menuToggle = querySelector(".menu-toggle", parent);
		this.colorPicker = colorPicker;
		this.colorMenu = colorMenu;
		this.inputs = [...getElementsByClassName("color-input", parent)];
		const [controls] = getElementsByClassName("color-controls", parent);
		this.controls = controls;
		this.controlKnobs = [...getElementsByClassName("knob", controls)];
		this.visuals = [...getElementsByClassName("visual-control", controls)];
		this.update();
		toggleEvents(this, true);
		Data.set(input, colorPickerString, this);
	}
	/** Returns the current colour value */
	get value() {
		return this.input.value;
	}
	/**
	* Sets a new colour value.
	*
	* @param {string} v new colour value
	*/
	set value(v) {
		this.input.value = v;
	}
	/** Check if the colour presets include any non-colour. */
	get hasNonColor() {
		return this.colorKeywords instanceof Array && this.colorKeywords.some((x) => nonColors.includes(x));
	}
	/** Returns hexadecimal value of the current colour. */
	get hex() {
		return this.color.toHex(true);
	}
	/** Returns the current colour value in {h,s,v,a} object format. */
	get hsv() {
		return this.color.toHsv();
	}
	/** Returns the current colour value in {h,s,l,a} object format. */
	get hsl() {
		return this.color.toHsl();
	}
	/** Returns the current colour value in {h,w,b,a} object format. */
	get hwb() {
		return this.color.toHwb();
	}
	/** Returns the current colour value in {r,g,b,a} object format. */
	get rgb() {
		return this.color.toRgb();
	}
	/** Returns the current colour value in {l,a,b,alpha} object format. */
	get lab() {
		return this.color.toLab();
	}
	/** Returns the current colour value in {l,c,h,alpha} object format. */
	get lch() {
		return this.color.toLch();
	}
	/** Returns the current colour value in {l,a,b,alpha} object format. */
	get oklab() {
		return this.color.toOklab();
	}
	/** Returns the current colour value in {l,c,h,alpha} object format. */
	get oklch() {
		return this.color.toOklch();
	}
	/** Returns the current colour brightness. */
	get brightness() {
		return this.color.brightness;
	}
	/** Returns the current colour luminance. */
	get luminance() {
		return this.color.luminance;
	}
	/** Checks if the current colour requires a light text colour. */
	get isDark() {
		const { color, brightness } = this;
		return brightness < 120 && color.a > .33;
	}
	/** Checks if the current input value is a valid colour. */
	get isValid() {
		const inputValue = this.input.value;
		return inputValue !== "" && new Color(inputValue).isValid;
	}
	/** Returns the colour appearance, usually the closest colour name for the current value. */
	get appearance() {
		return getAppearance(this.colorLabels, this.hsv, this.hsl, this.format);
	}
	/** Updates `ColorPicker` visuals. */
	updateVisuals() {
		const { controlPositions, visuals, visualSize, visualBackgrounds } = this;
		const [v1, v2, v3] = visuals;
		const { height: offsetHeight } = visualSize;
		const hue = controlPositions.c2y / offsetHeight;
		const alpha = 1 - controlPositions.c3y / offsetHeight;
		const roundA = roundPart(alpha * 100) / 100;
		const hueColor = new Color({
			h: hue * 360,
			s: 100,
			l: 50
		});
		const { r, g, b } = hueColor.toRgb();
		hueColor.setAlpha(alpha);
		const fillBackground = `linear-gradient(rgba(0,0,0,0) 0%, rgba(0,0,0,${roundA}) 100%),
      linear-gradient(to right, rgba(255,255,255,${roundA}) 0%, ${hueColor.toRgbString()} 100%),
      ${whiteGradient}`;
		const alphaBackground = `linear-gradient(rgba(${r},${g},${b},1) 0%,rgba(${r},${g},${b},0) 100%)`;
		/* istanbul ignore else */
		if (visualBackgrounds[0] !== fillBackground) {
			setElementStyle(v1, { background: fillBackground });
			visualBackgrounds[0] = fillBackground;
		}
		/* istanbul ignore else */
		if (visualBackgrounds[1] !== hueGradient) {
			setElementStyle(v2, { background: hueGradient });
			visualBackgrounds[1] = hueGradient;
		}
		/* istanbul ignore else */
		if (visualBackgrounds[2] !== alphaBackground) {
			setElementStyle(v3, { background: alphaBackground });
			visualBackgrounds[2] = alphaBackground;
		}
	}
	/**
	* The `ColorPicker` *focusout* event listener when open.
	*
	* @param e
	* @this {ColorPicker}
	*/
	handleFocusOut = ({ relatedTarget }) => {
		if (relatedTarget && !this.parent.contains(relatedTarget)) this.hide(true);
	};
	/**
	* The `ColorPicker` *keyup* event listener when open.
	*
	* @param e
	* @this {ColorPicker}
	*/
	handleDismiss = ({ code }) => {
		/* istanbul ignore else */
		if (this.isOpen && code === "Escape") this.hide();
	};
	/**
	* The `ColorPicker` *scroll* event listener when open.
	*
	* @param e
	*/
	handleScroll = (e) => {
		const { activeElement } = getDocument(this.input);
		this.updateDropdownPosition();
		if (this.dragElement) {
			const rect = getBoundingClientRect(this.dragElement);
			this.dragPosition = {
				left: rect.left,
				top: rect.top
			};
		}
		/* istanbul ignore next */
		if (["pointermove", "touchmove"].includes(e.type) && this.dragElement || activeElement && this.controlKnobs.includes(activeElement)) {
			e.stopPropagation();
			e.preventDefault();
		}
	};
	/**
	* The `ColorPicker` keyboard event listener for menu navigation.
	*
	* @param e
	*/
	menuKeyHandler = (e) => {
		const { target, code } = e;
		const { previousElementSibling, nextElementSibling, parentElement } = target;
		const isColorOptionsMenu = parentElement && hasClass(parentElement, "color-options");
		const allSiblings = parentElement ? [...parentElement.children] : /* istanbul ignore next */ [];
		const columnsCount = isColorOptionsMenu && Number(getElementStyle(parentElement, "--grid-fit"));
		const currentIndex = allSiblings.indexOf(target);
		const previousElement = currentIndex > -1 && columnsCount && allSiblings[currentIndex - columnsCount];
		const nextElement = currentIndex > -1 && columnsCount && allSiblings[currentIndex + columnsCount];
		if ([
			"ArrowDown",
			"ArrowUp",
			"Space"
		].includes(code)) e.preventDefault();
		if (isColorOptionsMenu) {
			if (previousElement && code === "ArrowUp") focus(previousElement);
			else if (nextElement && code === "ArrowDown") focus(nextElement);
			else if (previousElementSibling && code === "ArrowLeft") focus(previousElementSibling);
			else if (nextElementSibling && code === "ArrowRight") focus(nextElementSibling);
		} else if (previousElementSibling && ["ArrowLeft", "ArrowUp"].includes(code)) focus(previousElementSibling);
		else if (nextElementSibling && ["ArrowRight", "ArrowDown"].includes(code)) focus(nextElementSibling);
		if (["Enter", "Space"].includes(code)) this.menuClickHandler(e);
	};
	/**
	* The `ColorPicker` click event listener for the colour menu presets / defaults.
	*
	* @param e
	* @this {ColorPicker}
	*/
	menuClickHandler = (e) => {
		const { target } = e;
		const { colorMenu } = this;
		const newOption = (getAttribute(target, "data-value") || /* istanbul ignore next */ "").trim();
		/* istanbul ignore next */
		if (!newOption.length) return;
		const currentActive = querySelector("li.active", colorMenu);
		let newColor = newOption;
		newColor = nonColors.includes(newColor) ? "white" : newColor;
		newColor = newColor === "transparent" ? /* istanbul ignore next */ "rgba(0,0,0,0)" : newColor;
		const { r, g, b, a } = new Color(newColor);
		ObjectAssign(this.color, {
			r,
			g,
			b,
			a
		});
		this.update();
		/* istanbul ignore else */
		if (currentActive !== target) {
			/* istanbul ignore else */
			if (currentActive) {
				removeClass(currentActive, "active");
				removeAttribute(currentActive, ariaSelected);
			}
			addClass(target, "active");
			setAttribute(target, ariaSelected, "true");
			if (nonColors.includes(newOption)) this.value = newOption;
			firePickerChange(this);
		}
	};
	/**
	* The `ColorPicker` *touchstart* / *mousedown* events listener for control knobs.
	*
	* @param e
	*/
	pointerDown = (e) => {
		/* istanbul ignore next */
		if (e.button !== 0) return;
		const { target, clientX, clientY } = e;
		const { colorMenu, visuals, controlKnobs } = this;
		const [v1, v2, v3] = visuals;
		const [c1, c2, c3] = controlKnobs;
		this.updateVisualSize();
		const visual = controlKnobs.includes(target) ? target.previousElementSibling : target;
		const visualRect = getBoundingClientRect(visual);
		this.dragPosition = {
			left: visualRect.left,
			top: visualRect.top
		};
		const offsetX = clientX - visualRect.left;
		const offsetY = clientY - visualRect.top;
		/* istanbul ignore else */
		if (target === v1 || target === c1) {
			this.dragElement = visual;
			this.changeControl1(offsetX, offsetY);
		} else if (target === v2 || target === c2) {
			this.dragElement = visual;
			this.changeControl2(offsetY);
		} else if (target === v3 || target === c3) {
			this.dragElement = visual;
			this.changeAlpha(offsetY);
		}
		/* istanbul ignore else */
		if (colorMenu) {
			const currentActive = querySelector("li.active", colorMenu);
			/* istanbul ignore if */
			if (currentActive) {
				removeClass(currentActive, "active");
				removeAttribute(currentActive, ariaSelected);
			}
		}
		e.preventDefault();
	};
	/**
	* The `ColorPicker` *touchend* / *mouseup* events listener for control knobs.
	*
	* @param e
	* @this
	*/
	pointerUp = ({ target }) => {
		const { parent } = this;
		const doc = getDocument(parent);
		const currentOpen = querySelector(`${colorPickerParentSelector}.open`, doc) !== null;
		const selection = doc.getSelection();
		if (!this.dragElement && (!selection || !selection.toString().length) && !parent.contains(target)) this.hide(currentOpen);
		this.dragElement = void 0;
		this.dragPosition = void 0;
	};
	/**
	* The `ColorPicker` *touchmove* / *mousemove* events listener for control knobs.
	*
	* @param {PointerEvent} e
	*/
	pointerMove = (e) => {
		const { dragElement, visuals } = this;
		const [v1, v2, v3] = visuals;
		const { clientX, clientY } = e;
		if (!dragElement) return;
		const controlRect = this.dragPosition ?? getBoundingClientRect(dragElement);
		const offsetX = clientX - controlRect.left;
		const offsetY = clientY - controlRect.top;
		if (dragElement === v1) this.changeControl1(offsetX, offsetY);
		if (dragElement === v2) this.changeControl2(offsetY);
		if (dragElement === v3) this.changeAlpha(offsetY);
	};
	/**
	* The `ColorPicker` *keydown* event listener for control knobs.
	*
	* @param e
	*/
	handleKnobs = (e) => {
		const { target, code } = e;
		if (![
			"ArrowUp",
			"ArrowDown",
			"ArrowLeft",
			"ArrowRight"
		].includes(code)) return;
		e.preventDefault();
		const { controlKnobs } = this;
		this.updateVisualSize();
		const { width: offsetWidth, height: offsetHeight } = this.visualSize;
		const [c1, c2, c3] = controlKnobs;
		const { activeElement } = getDocument(c1);
		const currentKnob = controlKnobs.find((x) => x === activeElement);
		const yRatio = offsetHeight / 360;
		/* istanbul ignore else */
		if (currentKnob) {
			let offsetX = 0;
			let offsetY = 0;
			/* istanbul ignore else */
			if (target === c1) {
				const xRatio = offsetWidth / 100;
				/* istanbul ignore else */
				if (["ArrowLeft", "ArrowRight"].includes(code)) this.controlPositions.c1x += code === "ArrowRight" ? xRatio : -xRatio;
				else if (["ArrowUp", "ArrowDown"].includes(code)) this.controlPositions.c1y += code === "ArrowDown" ? yRatio : -yRatio;
				offsetX = this.controlPositions.c1x;
				offsetY = this.controlPositions.c1y;
				this.changeControl1(offsetX, offsetY);
			} else if (target === c2) {
				this.controlPositions.c2y += ["ArrowDown", "ArrowRight"].includes(code) ? yRatio : -yRatio;
				offsetY = this.controlPositions.c2y;
				this.changeControl2(offsetY);
			} else if (target === c3) {
				this.controlPositions.c3y += ["ArrowDown", "ArrowRight"].includes(code) ? yRatio : -yRatio;
				offsetY = this.controlPositions.c3y;
				this.changeAlpha(offsetY);
			}
			this.handleScroll(e);
		}
	};
	/** The event listener of the colour form inputs. */
	changeHandler = () => {
		let colorSource;
		const { inputs, format, value: currentValue, input } = this;
		const { activeElement } = getDocument(input);
		const [i1] = inputs;
		const config = colorFormats[format];
		const isNonColorValue = this.hasNonColor && nonColors.includes(currentValue);
		/* istanbul ignore else */
		if (activeElement === input || activeElement && inputs.includes(activeElement)) {
			if (activeElement === input) {
				if (isNonColorValue) colorSource = currentValue === "transparent" ? "rgba(0,0,0,0)" : "rgb(0,0,0)";
				else colorSource = currentValue;
			} else if (format === "hex" || !config) colorSource = i1.value;
			else {
				const source = { format: config.sourceFormat };
				config.components.forEach((c, index) => {
					const componentInput = inputs[index];
					/* istanbul ignore next */
					source[c.source] = componentInput ? parseFloat(componentInput.value) / c.parse : 0;
				});
				colorSource = source;
			}
			const { r, g, b, a } = new Color(colorSource);
			ObjectAssign(this.color, {
				r,
				g,
				b,
				a
			});
			this.setControlPositions();
			this.updateColor();
			if (activeElement === input && isNonColorValue) this.value = currentValue;
		}
	};
	/**
	* Updates `ColorPicker` first control:
	* * `lightness` and `saturation` for HEX/RGB;
	* * `lightness` and `hue` for HSL.
	*
	* @param X the X component of the offset
	* @param Y the Y component of the offset
	*/
	changeControl1(X, Y) {
		let [offsetX, offsetY] = [0, 0];
		const { controlPositions, visualSize } = this;
		const { width: offsetWidth, height: offsetHeight } = visualSize;
		if (X > offsetWidth) offsetX = offsetWidth;
		else if (X >= 0) offsetX = X;
		if (Y > offsetHeight) offsetY = offsetHeight;
		else if (Y >= 0) offsetY = Y;
		const hue = controlPositions.c2y / offsetHeight;
		const saturation = offsetX / offsetWidth;
		const lightness = 1 - offsetY / offsetHeight;
		const alpha = 1 - controlPositions.c3y / offsetHeight;
		const { r, g, b, a } = new Color({
			h: hue * 360,
			s: saturation * 100,
			v: lightness * 100,
			a: alpha
		});
		ObjectAssign(this.color, {
			r,
			g,
			b,
			a
		});
		this.controlPositions.c1x = offsetX;
		this.controlPositions.c1y = offsetY;
		this.updateColor();
	}
	/**
	* Updates `ColorPicker` second control:
	* * `hue` for HEX/RGB/HWB;
	* * `saturation` for HSL.
	*
	* @param Y the Y offset
	*/
	changeControl2(Y) {
		const { controlPositions, visualSize } = this;
		const { width: offsetWidth, height: offsetHeight } = visualSize;
		let offsetY = 0;
		if (Y > offsetHeight) offsetY = offsetHeight;
		else if (Y >= 0) offsetY = Y;
		const hue = offsetY / offsetHeight;
		const saturation = controlPositions.c1x / offsetWidth;
		const lightness = 1 - controlPositions.c1y / offsetHeight;
		const alpha = 1 - controlPositions.c3y / offsetHeight;
		const { r, g, b, a } = new Color({
			h: hue * 360,
			s: saturation * 100,
			v: lightness * 100,
			a: alpha
		});
		ObjectAssign(this.color, {
			r,
			g,
			b,
			a
		});
		this.controlPositions.c2y = offsetY;
		this.updateColor();
	}
	/**
	* Updates `ColorPicker` last control,
	* the `alpha` channel.
	*
	* @param Y
	*/
	changeAlpha(Y) {
		const { visualSize } = this;
		const { height: offsetHeight } = visualSize;
		let offsetY = 0;
		if (Y > offsetHeight) offsetY = offsetHeight;
		else if (Y >= 0) offsetY = Y;
		const alpha = 1 - offsetY / offsetHeight;
		this.color.setAlpha(alpha);
		this.controlPositions.c3y = offsetY;
		this.updateColor();
	}
	/**
	* Updates `ColorPicker` control positions on:
	* * initialization
	* * window resize
	*/
	update = () => {
		this.updateDropdownPosition();
		this.setControlPositions();
		this.updateColor(true);
	};
	/** Updates the open dropdown position on *scroll* event. */
	updateDropdownPosition() {
		const { input, colorPicker, colorMenu } = this;
		const { top, bottom } = getBoundingClientRect(input);
		const { offsetHeight: elHeight } = input;
		const windowHeight = getDocumentElement(input).clientHeight;
		const dropdown = hasClass(colorPicker, "show") ? colorPicker : colorMenu;
		/* istanbul ignore next */
		if (!dropdown) return;
		const { offsetHeight: dropHeight } = dropdown;
		const distanceBottom = windowHeight - bottom;
		const distanceTop = top;
		const bottomExceed = top + dropHeight + elHeight > windowHeight;
		const topExceed = top - dropHeight < 0;
		if ((hasClass(dropdown, "bottom") || !topExceed) && distanceBottom < distanceTop && bottomExceed) {
			removeClass(dropdown, "bottom");
			addClass(dropdown, "top");
		} else {
			removeClass(dropdown, "top");
			addClass(dropdown, "bottom");
		}
	}
	/**
	* Refreshes the cached size of the visual controls.
	*
	* The size is read on show, on resize, on drag start and on keyboard input,
	* reading it in the hot paths forces a synchronous layout.
	*/
	updateVisualSize() {
		const { visuals, visualSize } = this;
		const { offsetWidth, offsetHeight } = visuals[0];
		visualSize.width = offsetWidth;
		visualSize.height = offsetHeight;
	}
	/** Updates control knobs' positions. */
	setControlPositions() {
		const { color } = this;
		this.updateVisualSize();
		const { width: offsetWidth, height: offsetHeight } = this.visualSize;
		const alpha = color.a;
		const { h, s: saturation, v: lightness } = color.toHsv();
		const hue = getHue(h) / 360;
		this.controlPositions.c1x = saturation * offsetWidth;
		this.controlPositions.c1y = (1 - lightness) * offsetHeight;
		this.controlPositions.c2y = hue * offsetHeight;
		this.controlPositions.c3y = (1 - alpha) * offsetHeight;
	}
	/**
	* Updates the component after a colour or a control position change.
	*
	* The colour format values are computed once and shared by the appearance
	* label and the colour form inputs, the conversions are expensive.
	*
	* @param {boolean=} isPrevented when `true`, the component original event is prevented
	*/
	updateColor(isPrevented) {
		const { color, format } = this;
		const config = colorFormats[format];
		const values = config ? config.values(color) : void 0;
		this.updateAppearance(values);
		this.updateInputs(isPrevented, values);
		this.updateControls();
		this.updateVisuals();
	}
	/** Update the visual appearance label and control knob labels. */
	updateAppearance(values) {
		const { componentLabels, color, parent, format, controlKnobs } = this;
		const { appearanceLabel, hexLabel, valueLabel } = componentLabels;
		const [knob1, knob2, knob3] = controlKnobs;
		const hsv = this.hsv;
		const hsl = this.hsl;
		const hex = this.hex;
		const alpha = color.a;
		const hue = roundPart(getHue(hsv.h));
		const saturation = roundPart(hsv.s * 100);
		const lightness = roundPart(hsv.v * 100);
		const colorName = getAppearance(this.colorLabels, hsv, hsl, format);
		const config = colorFormats[format];
		const colorLabel = format === "hex" ? `${hexLabel} ${hex.split("").join(" ")}` : getColorLabel(format, config, values) || `${hexLabel} ${hex.split("").join(" ")}`;
		if (format === "hwb") {
			const { hwb } = this;
			const whiteness = roundPart(hwb.w * 100);
			const blackness = roundPart(hwb.b * 100);
			setAttribute(knob1, ariaValueText, `${whiteness}% & ${blackness}%`);
			setAttribute(knob1, ariaValueNow, `${whiteness}`);
			setAttribute(knob2, ariaDescription, `${valueLabel}: ${colorLabel}. ${appearanceLabel}: ${colorName}.`);
			setAttribute(knob2, ariaValueText, `${hue}%`);
			setAttribute(knob2, ariaValueNow, `${hue}`);
		} else {
			setAttribute(knob1, ariaValueText, `${lightness}% & ${saturation}%`);
			setAttribute(knob1, ariaValueNow, `${lightness}`);
			setAttribute(knob2, ariaDescription, `${valueLabel}: ${colorLabel}. ${appearanceLabel}: ${colorName}.`);
			setAttribute(knob2, ariaValueText, `${hue}°`);
			setAttribute(knob2, ariaValueNow, `${hue}`);
		}
		const alphaValue = roundPart(alpha * 100);
		setAttribute(knob3, ariaValueText, `${alphaValue}%`);
		setAttribute(knob3, ariaValueNow, `${alphaValue}`);
		const newColor = color.toRgbCSS4String();
		setElementStyle(this.input, { backgroundColor: newColor });
		if (!this.isDark) {
			if (hasClass(parent, "txt-dark")) removeClass(parent, "txt-dark");
			if (!hasClass(parent, "txt-light")) addClass(parent, "txt-light");
		} else {
			if (hasClass(parent, "txt-light")) removeClass(parent, "txt-light");
			if (!hasClass(parent, "txt-dark")) addClass(parent, "txt-dark");
		}
	}
	/** Updates the control knobs actual positions. */
	updateControls() {
		const { controlKnobs, controlPositions } = this;
		let { c1x, c1y, c2y, c3y } = controlPositions;
		const [control1, control2, control3] = controlKnobs;
		[c1x, c1y, c2y, c3y] = [
			c1x,
			c1y,
			c2y,
			c3y
		].map(roundPart);
		setElementStyle(control1, { transform: `translate3d(${c1x - 4}px,${c1y - 4}px,0)` });
		setElementStyle(control2, { transform: `translate3d(0,${c2y - 4}px,0)` });
		setElementStyle(control3, { transform: `translate3d(0,${c3y - 4}px,0)` });
	}
	/**
	* Updates all color form inputs.
	*
	* @param isPrevented when `true`, the component original event is prevented
	* @param values the color format values, computed by the caller
	*/
	updateInputs(isPrevented, values) {
		const { value: oldColor, format, inputs, color } = this;
		const [i1] = inputs;
		const config = colorFormats[format];
		const newColor = getColorString(color, format);
		/* istanbul ignore else */
		if (format === "hex") i1.value = this.hex;
		else if (config) {
			const source = values ?? config.values(color);
			config.components.forEach((c, index) => {
				const componentInput = inputs[index];
				if (!componentInput) return;
				componentInput.value = `${roundValue((source[c.source] ?? 0) * c.display, c.precision)}`;
			});
		}
		this.value = newColor;
		if (!isPrevented && newColor !== oldColor) firePickerChange(this);
	}
	/**
	* Toggle the `ColorPicker` dropdown visibility.
	*
	* @param e
	*/
	togglePicker = (e) => {
		if (e) e.preventDefault();
		const { colorPicker } = this;
		if (this.isOpen && hasClass(colorPicker, "show")) this.hide(true);
		else showDropdown(this, colorPicker);
	};
	/** Shows the `ColorPicker` dropdown. */
	showPicker = () => {
		const { colorPicker } = this;
		if (!["top", "bottom"].some((c) => hasClass(colorPicker, c))) showDropdown(this, colorPicker);
	};
	/**
	* Toggles the visibility of the `ColorPicker` presets menu.
	*
	* @param e
	* @this {ColorPicker}
	*/
	toggleMenu = (e) => {
		if (e) e.preventDefault();
		const { colorMenu } = this;
		if (this.isOpen && hasClass(colorMenu, "show")) this.hide(true);
		else showDropdown(this, colorMenu);
	};
	/**
	* Hides the currently open `ColorPicker` dropdown.
	*
	* @param {boolean=} focusPrevented
	*/
	hide(focusPrevented) {
		/* istanbul ignore next */
		if (!this.isOpen) return;
		const { pickerToggle, menuToggle, colorPicker, colorMenu, parent, input } = this;
		const openPicker = hasClass(colorPicker, "show");
		const openDropdown = openPicker ? colorPicker : colorMenu;
		const relatedBtn = openPicker ? pickerToggle : menuToggle;
		const animationDuration = openDropdown && getElementTransitionDuration(openDropdown);
		this.value = getColorString(this.color, this.format);
		/* istanbul ignore else */
		if (openDropdown) {
			removeClass(openDropdown, "show");
			setAttribute(relatedBtn, ariaExpanded, "false");
			setTimeout(() => {
				removePosition(openDropdown);
				/* istanbul ignore else */
				if (!querySelector(".show", parent)) {
					removeClass(parent, "open");
					toggleEventsOnShown(this);
					this.isOpen = false;
				}
			}, animationDuration);
		}
		if (!focusPrevented) focus(pickerToggle);
		setAttribute(input, tabindex, "-1");
		if (relatedBtn === menuToggle) setAttribute(menuToggle, tabindex, "-1");
	}
	/** Removes `ColorPicker` from target `<input>`. */
	dispose() {
		const { input, parent } = this;
		this.hide(true);
		toggleEvents(this);
		[...parent.children].forEach((el) => {
			if (el !== input) el.remove();
		});
		removeAttribute(input, tabindex);
		setElementStyle(input, { backgroundColor: "" });
		["txt-light", "txt-dark"].forEach((c) => removeClass(parent, c));
		Data.remove(input, colorPickerString);
	}
};
export { ColorPicker as default };

//# sourceMappingURL=color-picker.mjs.map