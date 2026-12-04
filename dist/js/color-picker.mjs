/*!
* ColorPicker v2.0.4 (https://thednp.github.io/color-picker)
* Copyright 2022-2026 © thednp
* Licensed under MIT (https://github.com/thednp/color-picker/blob/main/LICENSE)
*/
// node_modules/.pnpm/@thednp+shorty@2.0.14/node_modules/@thednp/shorty/dist/index.js
/*!
* @thednp/shorty ESM v2.0.14 (https://github.com/thednp/shorty)
* Copyright 2026 © thednp
* Licensed under MIT (https://github.com/thednp/shorty/blob/master/LICENSE)
*/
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
"onmouseleave" in document;
/**
* A global namespace for 'transitionDuration' string.
*/
const transitionDuration = "transitionDuration";
/**
* A global namespace for `transitionProperty` string for modern browsers.
*/
const transitionProperty = "transitionProperty";
/**
* A global namespace for `touchcancel` event.
*/
const tabindex = "tabindex";
navigator.userAgentData;
const { userAgent: userAgentString } = navigator;
/**
* Add eventListener to an `EventTarget` object.
*/
const on = (element, eventName, listener, options) => {
	const ops = options || false;
	element.addEventListener(eventName, listener, ops);
};
/**
* Remove eventListener from an `EventTarget` object.
*/
const off = (element, eventName, listener, options) => {
	const ops = options || false;
	element.removeEventListener(eventName, listener, ops);
};
/**
* Shortcut for `Element.getAttribute()` method.
*
* @param element target element
* @param att attribute name
* @returns attribute value
*/
const getAttribute = (element, att) => element.getAttribute(att);
/**
* Shortcut for `Element.setAttribute()` method.
*
* @param element target element
* @param att attribute name
* @param value attribute value
*/
const setAttribute = (element, att, value) => element.setAttribute(att, value);
/**
* Shortcut for `Element.removeAttribute()` method.
*
* @param element target element
* @param att attribute name
*/
const removeAttribute = (element, att) => element.removeAttribute(att);
/**
* Add one or more CSS classes to `Element.classList`.
*
* @param element target
* @param classNAME to add
*/
const addClass = (element, ...classNAME) => {
	element.classList.add(...classNAME);
};
/**
* Remove one or more classes from `Element.classList`.
*
* @param element target
* @param classNAME to remove
*/
const removeClass = (element, ...classNAME) => {
	element.classList.remove(...classNAME);
};
/**
* Check class in `Element.classList`.
*
* @param element target
* @param classNAME to check
*/
const hasClass = (element, classNAME) => {
	return element.classList.contains(classNAME);
};
/**
* A global namespace for `document.body`.
*/
const { body: documentBody } = document;
/**
* A global namespace for `document.documentElement` or the `<HTML>`.
*/
const { documentElement } = document;
/**
* A global namespace for `document.head`.
*/
const { head: documentHead } = document;
/**
* Checks if a value is an `Object`.
*
* @param obj the target object
* @returns the query result
*/
const isObject = (obj) => obj !== null && obj !== void 0 && typeof obj === "object" || false;
/**
* Checks if an object is a `Node`.
*
* @param node the target object
* @see https://dom.spec.whatwg.org/#node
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
* @returns the query result
*/
const isNode = (node) => isObject(node) && typeof node.nodeType === "number" && [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9,
	10,
	11
].some((x) => node.nodeType === x) || false;
/**
* Checks if an object is an `Element`.
*
* @param element the target object
* @returns the query result
*/
const isElement = (element) => isNode(element) && element.nodeType === 1 || false;
const componentData = /* @__PURE__ */ new Map();
/**
* An interface for web components background data.
*
* @see https://github.com/thednp/bootstrap.native/blob/master/src/components/base-component.js
*/
const Data = {
	data: componentData,
	set: (element, component, instance) => {
		if (!isElement(element)) return;
		if (!componentData.has(component)) componentData.set(component, /* @__PURE__ */ new Map());
		componentData.get(component).set(element, instance);
	},
	getAllFor: (component) => {
		return componentData.get(component) || null;
	},
	get: (element, component) => {
		if (!isElement(element) || !component) return null;
		const instanceMap = Data.getAllFor(component);
		return element && instanceMap && instanceMap.get(element) || null;
	},
	remove: (element, component) => {
		const instanceMap = Data.getAllFor(component);
		if (!instanceMap || !isElement(element)) return;
		instanceMap.delete(element);
		if (instanceMap.size === 0) componentData.delete(component);
	}
};
/**
* An alias for `Data.get()`.
*/
const getInstance = (target, component) => Data.get(target, component);
/**
* Transform a string to camel case.
* @param input source string
*/
const camelCase = (input) => input?.trim().replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => index === 0 ? word.toLowerCase() : word.toUpperCase()).replace(/\s+/g, "");
/**
* Shortie for `typeof SOMETHING === "string"`.
*
* @param str input value
* @returns the query result
*/
const isString = (str) => typeof str === "string" || false;
/**
* Check if a target object is `Window`.
* => equivalent to `object instanceof Window`
*
* @param obj the target object
* @returns the query result
*/
const isWindow = (obj) => isObject(obj) && obj.constructor.name === "Window" || false;
/**
* Checks if an object is a `Document`.
*
* @see https://dom.spec.whatwg.org/#node
*
* @param obj the target object
* @returns the query result
*/
const isDocument = (obj) => isNode(obj) && obj.nodeType === 9 || false;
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
* Shortcut for `Object.assign()` static method.
*
* @param obj a target object
* @param source source object(s)
* @see https://github.com/devinrhode2/ObjectTyped/blob/master/src/index.ts
*/
const ObjectAssign = (obj, ...source) => Object.assign(obj, ...source);
/**
* Shortie for `document.createElement` method
* which allows you to create a new `HTMLElement` for a given `tagName`
* or based on an object with specific non-readonly attributes with string values:
* `id`, `className`, `textContent`, `style`, etc.
*
* @see https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement
*
* @param param `tagName` or object
* @return a new `HTMLElement`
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
* Shortie for `document.createElementNS` method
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
* @return a new `Element`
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
* Shortcut for the `Element.dispatchEvent(Event)` method.
*
* @param element is the target
* @param event is the `Event` object
*/
const dispatchEvent = (element, event) => element.dispatchEvent(event);
/**
* Shortcut for `window.getComputedStyle(element).propertyName`
* static method.
*
* * If `element` parameter is not an `Element`, `getComputedStyle`
* throws a `ReferenceError`.
*
* @param element target `Element`
* @param property the css property
* @param pseudoElt pseudo-elements
* @return the css property value
*/
const getElementStyle = (element, property, pseudoElt) => {
	const computedStyle = getComputedStyle(element, pseudoElt);
	const prop = property.replace("webkit", "Webkit").replace(/([A-Z])/g, "-$1").toLowerCase();
	return computedStyle.getPropertyValue(prop);
};
/**
* Utility to get the computed `transitionDuration`
* from Element in miliseconds.
*
* @param element target
* @return the `transitionDuration` value in miliseconds
*/
const getElementTransitionDuration = (element) => {
	const propertyValue = getElementStyle(element, transitionProperty);
	const durationValue = getElementStyle(element, transitionDuration);
	const durationScale = durationValue.includes("ms") ? 1 : 1e3;
	const duration = propertyValue && propertyValue !== "none" ? parseFloat(durationValue) * durationScale : 0;
	return !Number.isNaN(duration) ? duration : 0;
};
/**
* Shortie for `HTMLOrSVGElement.focus()` method.
*
* @param element is the target
* @param options allows to pass additional options such as `preventScroll: boolean`
*/
const focus = (element, options) => element.focus(options);
/**
* Utility to normalize component options
*
* @param value the input value
* @return the normalized value
*/
const normalizeValue = (value) => {
	if (["true", true].includes(value)) return true;
	if (["false", false].includes(value)) return false;
	if ([
		"null",
		"",
		null,
		void 0
	].includes(value)) return null;
	if (value !== "" && !Number.isNaN(+value)) return +value;
	return value;
};
/**
* Shortcut for `Object.entries()` static method.
*
* @param obj a target object
* @returns the entries of an object in an array format [key, value][]
* @see https://github.com/devinrhode2/ObjectTyped/blob/master/src/index.ts
*/
const ObjectEntries = (obj) => Object.entries(obj);
/**
* Utility to normalize component options.
*
* @param element target
* @param defaultOps component default options
* @param inputOps component instance options
* @param ns component namespace
* @return normalized component options object
*/
const normalizeOptions = (element, defaultOps, inputOps, ns) => {
	if (!isElement(element)) return defaultOps;
	const INPUT = { ...inputOps };
	const data = { ...element.dataset };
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
* Shortcut for `Object.fromEntries()` static method.
*
* @param entries a target entries object
* @returns a new Object created from the specified entries in array format [key, value][]
* @see https://github.com/devinrhode2/ObjectTyped/blob/master/src/index.ts
*/
const ObjectFromEntries = (entries) => Object.fromEntries(entries);
/**
* Utility to force re-paint of an `HTMLElement` target.
*
* @param element is the target
* @return the `Element.offsetHeight` value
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
		if (value && isString(key) && key.includes("--")) element.style.setProperty(key, value);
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
const isMap = (obj) => isObject(obj) && obj.constructor.name === "Map" || false;
// @license test  comment
/* @license comment */
/* test @license comment */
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
const isHTMLElement = (element) => isElement(element) && "offsetWidth" in element || false;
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
const getDocumentElement = (node) => {
	return getDocument(node).documentElement;
};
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
* Shortie for the `Array.isArray()` static method.
*
* @param obj array-like iterable object
* @returns the query result
*/
const isArray = (obj) => Array.isArray(obj) || false;
/**
* Shortcut for `HTMLElement.closest` method which also works
* with children of `ShadowRoot`. The order of the parameters
* is intentional since they're both required.
*
* @see https://stackoverflow.com/q/54520554/803358
*
* @param element target Element to check
* @param selector the selector string
* @return the query result
*/
const closest = (element, selector) => {
	if (!element || !selector) return null;
	return element.closest(selector) || closest(element.getRootNode().host, selector) || null;
};
/**
* Utility to check if target is typeof `Element`, `Node`
* or find one that matches a selector.
*
* @param selector the input selector or target element
* @param parent optional node to look into
* @return the `Element` or null
*/
const querySelector = (selector, parent) => {
	if (isElement(selector)) return selector;
	return (isElement(parent) ? parent : getDocument()).querySelector(selector);
};
/**
* Shortcut for `Element.getElementsByClassName` method. Some `Node` elements
* like `ShadowRoot` do not support `getElementsByClassName`.
*
* @param selector the class name
* @param parent optional Element to look into
* @return the 'HTMLCollection'
*/
const getElementsByClassName = (selector, parent) => {
	return (parent && isNode(parent) ? parent : getDocument()).getElementsByClassName(selector);
};
// node_modules/.pnpm/@thednp+color@1.0.14/node_modules/@thednp/color/dist/index.mjs
const I = [
	"transparent",
	"currentColor",
	"inherit",
	"revert",
	"initial"
];
const i = (o) => {
	const t = Math.floor(o);
	return o - t < .5 ? t : Math.round(o);
};
const T = [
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
const U = "deg|rad|grad|turn";
const D = "[-\\+]?\\d+%?";
const L = "[-\\+]?\\d*\\.\\d+%?";
const V = `[-\\+]?\\d*\\.?\\d+(?:${U})?`;
const x = `(?:${L})|(?:${D})`;
const F = `(?:${x})|(?:${V}?)`;
const tr = "(?:[\\s|\\(\\s|\\s\\(\\s]+)?";
const er = "(?:[\\s|\\)\\s]+)?";
const P = "(?:[,|\\s]+)";
const w = `${tr}(${F})${P}(${x})${P}(${x})(?:[,|\\/\\s]*)?(${x})?${er}`;
const f = {
	CSS_UNIT: new RegExp(F),
	ANGLES: U,
	CSS_ANGLE: V,
	CSS_INTEGER: D,
	CSS_NUMBER: L,
	CSS_UNIT2: F,
	PERMISSIVE_MATCH: w,
	hwb: new RegExp(`hwb${w}`),
	rgb: new RegExp(`rgb(?:a)?${w}`),
	hsl: new RegExp(`hsl(?:a)?${w}`),
	hsv: new RegExp(`hsv(?:a)?${w}`),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
const Z = (o) => I.includes(o);
const y = (o, t) => o !== null && typeof o == "object" && Object.keys(t).every((r) => r in o);
const z = (o) => `${o}`.includes(".") && parseFloat(o) === 1;
const O = (o) => typeof o == "string" && o.includes("%");
const c = (o) => !!f.CSS_UNIT.exec(`${o}`);
const J = [
	"rgb",
	"hex",
	"hsl",
	"hsv",
	"hwb"
];
const K = (o) => I.includes(o) || ["#", ...J].some((t) => o.includes(t)) ? !1 : T.some(([t]) => o === t);
const _ = 1e-6;
const nr = (o, t) => Math.abs(o * t - t) < _ ? 1 : o < _ ? 0 : o;
const u = (o, t) => {
	let r = o;
	return z(o) && (r = "100%"), O(r) ? Number.parseFloat(r) / 100 : (r = typeof r != "number" ? Number.parseFloat(r) : r, t === 360 ? r = (r < 0 ? r % t + t : r > 360 ? r % t : r) / t : (r = Math.min(t, Math.max(0, r)), r = r / t), nr(r, t));
};
const N = (o) => {
	let t = parseFloat(o);
	return (Number.isNaN(t) || t < 0 || t > 1) && (t = 1), t;
};
const A = (o) => Math.min(1, Math.max(0, o));
const d = (o) => o.length === 1 ? `0${o}` : String(o);
const Q = (o) => {
	const [[, t]] = T.filter(([r]) => r === o.toLowerCase());
	return t;
};
const h = (o) => parseInt(o, 16);
const M = (o) => h(o) / 255;
const X = (o) => i(o * 255).toString(16);
const G = (o, t, r) => {
	const e = Math.max(o, t, r), s = Math.min(o, t, r);
	let n = 0, g = 0;
	const a = (e + s) / 2;
	if (e === s) g = 0, n = 0;
	else {
		const b = e - s;
		g = a > .5 ? b / (2 - e - s) : b / (e + s), e === o && (n = (t - r) / b + (t < r ? 6 : 0)), e === t && (n = (r - o) / b + 2), e === r && (n = (o - t) / b + 4), n /= 6;
	}
	return {
		h: n,
		s: g,
		l: a
	};
};
const v = (o, t, r) => {
	let e = r;
	return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? o + (t - o) * (6 * e) : e < .5 ? t : e < 2 / 3 ? o + (t - o) * (2 / 3 - e) * 6 : o;
};
const S = (o, t, r) => {
	let e = 0, s = 0, n = 0;
	if (t === 0) s = r, n = r, e = r;
	else {
		const g = r < .5 ? r * (1 + t) : r + t - r * t, a = 2 * r - g;
		e = v(a, g, o + 1 / 3), s = v(a, g, o), n = v(a, g, o - 1 / 3);
	}
	return {
		r: e,
		g: s,
		b: n
	};
};
const j = (o, t, r) => {
	let e = 0, s = 0;
	const n = Math.min(o, t, r), g = Math.max(o, t, r), a = 1 - g;
	if (g === n) return {
		h: 0,
		w: n,
		b: a
	};
	o === n ? (e = t - r, s = 3) : (e = t === n ? r - o : o - t, s = t === n ? 5 : 1);
	const b = (s - e / (g - n)) / 6;
	return {
		h: b === 1 ? 0 : b,
		w: n,
		b: a
	};
};
const Y = (o, t, r) => {
	if (t + r >= 1) {
		const g = t / (t + r);
		return {
			r: g,
			g,
			b: g
		};
	}
	let { r: e, g: s, b: n } = S(o, 1, .5);
	return [e, s, n] = [
		e,
		s,
		n
	].map((g) => g * (1 - t - r) + t), {
		r: e,
		g: s,
		b: n
	};
};
const q = (o, t, r) => {
	const e = Math.max(o, t, r), s = Math.min(o, t, r);
	let n = 0;
	const g = e, a = e - s, b = e === 0 ? 0 : a / e;
	return e === s ? n = 0 : (o === e && (n = (t - r) / a + (t < r ? 6 : 0)), t === e && (n = (r - o) / a + 2), r === e && (n = (o - t) / a + 4), n /= 6), {
		h: n,
		s: b,
		v: g
	};
};
const E = (o, t, r) => {
	const e = o * 6, s = t, n = r, g = Math.floor(e), a = e - g, b = n * (1 - s), l = n * (1 - a * s), p = n * (1 - (1 - a) * s), $ = g % 6;
	return {
		r: [
			n,
			l,
			b,
			b,
			p,
			n
		][$],
		g: [
			p,
			n,
			n,
			l,
			b,
			b
		][$],
		b: [
			b,
			b,
			p,
			n,
			n,
			l
		][$]
	};
};
const R = (o, t, r, e) => {
	const s = [
		d(i(o).toString(16)),
		d(i(t).toString(16)),
		d(i(r).toString(16))
	];
	return e && s[0].charAt(0) === s[0].charAt(1) && s[1].charAt(0) === s[1].charAt(1) && s[2].charAt(0) === s[2].charAt(1) ? s[0].charAt(0) + s[1].charAt(0) + s[2].charAt(0) : s.join("");
};
const C = (o, t, r, e, s) => {
	const n = [
		d(i(o).toString(16)),
		d(i(t).toString(16)),
		d(i(r).toString(16)),
		d(X(e))
	];
	return s && n[0].charAt(0) === n[0].charAt(1) && n[1].charAt(0) === n[1].charAt(1) && n[2].charAt(0) === n[2].charAt(1) && n[3].charAt(0) === n[3].charAt(1) ? n[0].charAt(0) + n[1].charAt(0) + n[2].charAt(0) + n[3].charAt(0) : n.join("");
};
const W = (o) => {
	const t = String(o).trim().toLowerCase();
	if (K(t)) return Object.assign(Q(t), {
		a: 1,
		format: "rgb",
		ok: !0
	});
	if (Z(t)) return {
		r: 0,
		g: 0,
		b: 0,
		a: t === "transparent" ? 0 : 1,
		format: "rgb",
		ok: !0
	};
	let [, r, e, s, n] = f.rgb.exec(t) || [];
	return r && e && s ? {
		r,
		g: e,
		b: s,
		a: n !== void 0 ? n : 1,
		format: "rgb",
		ok: !0
	} : ([, r, e, s, n] = f.hsl.exec(t) || [], r && e && s ? {
		h: r,
		s: e,
		l: s,
		a: n !== void 0 ? n : 1,
		format: "hsl",
		ok: !0
	} : ([, r, e, s, n] = f.hsv.exec(t) || [], r && e && s ? {
		h: r,
		s: e,
		v: s,
		a: n !== void 0 ? n : 1,
		format: "hsv",
		ok: !0
	} : ([, r, e, s, n] = f.hwb.exec(t) || [], r && e && s ? {
		h: r,
		w: e,
		b: s,
		a: n !== void 0 ? n : 1,
		format: "hwb",
		ok: !0
	} : ([, r, e, s, n] = f.hex8.exec(t) || [], r && e && s && n ? {
		r: h(r),
		g: h(e),
		b: h(s),
		a: M(n),
		format: "hex",
		ok: !0
	} : ([, r, e, s] = f.hex6.exec(t) || [], r && e && s ? {
		r: h(r),
		g: h(e),
		b: h(s),
		a: 1,
		format: "hex",
		ok: !0
	} : ([, r, e, s, n] = f.hex4.exec(t) || [], r && e && s && n ? {
		r: h(r + r),
		g: h(e + e),
		b: h(s + s),
		a: M(n + n),
		format: "hex",
		ok: !0
	} : ([, r, e, s] = f.hex3.exec(t) || [], r && e && s ? {
		r: h(r + r),
		g: h(e + e),
		b: h(s + s),
		a: 1,
		format: "hex",
		ok: !0
	} : {
		r: 0,
		g: 0,
		b: 0,
		a: 1,
		format: "rgb",
		ok: !o
	})))))));
};
const or = (o, t, r) => ({
	r: u(o, 255),
	g: u(t, 255),
	b: u(r, 255)
});
const B = (o) => {
	let t = {
		r: 0,
		g: 0,
		b: 0
	}, r = o, e = 1, s, n, g, a, b, l, p, $, m = "rgb", k = !1;
	if ((!r || typeof r == "string") && (r = W(r), k = r.ok || k), y(r, t) && c(r.r) && c(r.g) && c(r.b)) {
		if ([
			"format",
			"ok",
			"originalInput"
		].every((H) => H in r)) return { ...r };
		({r: p, g: $, b} = r), t = or(p, $, b), m = "format" in r ? r.format : "rgb";
	}
	return y(r, {
		h: 0,
		s: 0,
		v: 0
	}) && c(r.h) && c(r.s) && c(r.v) && ({h: l, s, v: n} = r, l = u(l, 360), s = u(s, 100), n = u(n, 100), t = E(l, s, n), m = "hsv"), y(r, {
		h: 0,
		s: 0,
		l: 0
	}) && c(r.h) && c(r.s) && c(r.l) && ({h: l, s, l: g} = r, l = u(l, 360), s = u(s, 100), g = u(g, 100), t = S(l, s, g), m = "hsl"), y(r, {
		h: 0,
		w: 0,
		b: 0
	}) && c(r.h) && c(r.w) && c(r.b) && ({h: l, w: a, b} = r, l = u(l, 360), a = u(a, 100), b = u(b, 100), t = Y(l, a, b), m = "hwb"), c(r.a) && (e = r.a, e = O(e) || parseFloat(`${e}`) > 1 ? u(e, 100) : e), {
		...t,
		a: N(e),
		format: m,
		ok: k
	};
};
const gr = "1.0.14";
var rr = class rr {
	static matchers = f;
	static isOnePointZero = z;
	static isPercentage = O;
	static isValidCSSUnit = c;
	static isNonColor = Z;
	static isColorName = K;
	static isColorType = y;
	static pad2 = d;
	static clamp01 = A;
	static bound01 = u;
	static boundAlpha = N;
	static getRGBFromName = Q;
	static convertHexToDecimal = M;
	static convertDecimalToHex = X;
	static rgbToHsl = G;
	static rgbToHex = R;
	static rgbToHsv = q;
	static rgbToHwb = j;
	static rgbaToHex = C;
	static hslToRgb = E;
	static hsvToRgb = E;
	static hueToRgb = v;
	static hwbToRgb = Y;
	static parseIntFromHex = h;
	static stringInputToObject = W;
	static inputToRGB = B;
	static roundPart = i;
	static webColors = T;
	static nonColors = I;
	static version = gr;
	r;
	g;
	b;
	a;
	format;
	ok;
	originalInput;
	constructor(t, r) {
		const e = r && J.includes(r) ? r : "", { r: s, g: n, b: g, a, ok: b, format: l } = B(t);
		this.originalInput = t, this.r = s, this.g = n, this.b = g, this.a = a, this.ok = b, this.format = e || l;
	}
	/**
	* Checks if the current input value is a valid colour.
	*/
	get isValid() {
		return this.ok;
	}
	/**
	* Checks if the current colour requires a light text colour.
	*/
	get isDark() {
		return this.brightness < 120;
	}
	/**
	* Returns the perceived luminance of a colour.
	*
	* @see http://www.w3.org/TR/2008/REC-WCAG20-20081211/#relativeluminancedef
	*/
	get luminance() {
		const { r: t, g: r, b: e } = this;
		let s = 0, n = 0, g = 0;
		return t <= .03928 ? s = t / 12.92 : s = ((t + .055) / 1.055) ** 2.4, r <= .03928 ? n = r / 12.92 : n = ((r + .055) / 1.055) ** 2.4, e <= .03928 ? g = e / 12.92 : g = ((e + .055) / 1.055) ** 2.4, .2126 * s + .7152 * n + .0722 * g;
	}
	/**
	* Returns the perceived brightness of the colour.
	*/
	get brightness() {
		const { r: t, g: r, b: e } = this.toRgb();
		return (t * 299 + r * 587 + e * 114) / 1e3;
	}
	/**
	* Returns the web colour name closest to the current colour.
	*/
	get name() {
		const { r: t, g: r, b: e } = this.toRgb(), [s] = T.map(([n, g]) => {
			return [n, (((g.r - t) * .3) ** 2 + ((g.g - r) * .6) ** 2 + ((g.b - e) * .1) ** 2) ** .5];
		}).find(([, n], g, a) => n === Math.min(...a.map(([, b]) => b)));
		return s;
	}
	/**
	* Returns the colour as an RGBA object.
	*/
	toRgb() {
		let { r: t, g: r, b: e, a: s } = this;
		return [t, r, e] = [
			t,
			r,
			e
		].map((n) => i(n * 255 * 100) / 100), s = i(s * 100) / 100, {
			r: t,
			g: r,
			b: e,
			a: s
		};
	}
	/**
	* Returns the RGBA values concatenated into a CSS3 Module string format.
	* * rgb(255,255,255)
	* * rgba(255,255,255,0.5)
	*/
	toRgbString() {
		const { r: t, g: r, b: e, a: s } = this.toRgb(), [n, g, a] = [
			t,
			r,
			e
		].map(i);
		return s === 1 ? `rgb(${n}, ${g}, ${a})` : `rgba(${n}, ${g}, ${a}, ${s})`;
	}
	/**
	* Returns the RGBA values concatenated into a CSS4 Module string format.
	* * rgb(255 255 255)
	* * rgb(255 255 255 / 50%)
	*/
	toRgbCSS4String() {
		const { r: t, g: r, b: e, a: s } = this.toRgb(), [n, g, a] = [
			t,
			r,
			e
		].map(i);
		return `rgb(${n} ${g} ${a}${s === 1 ? "" : ` / ${i(s * 100)}%`})`;
	}
	/**
	* Returns the hexadecimal value of the colour. When the parameter is *true*
	* it will find a 3 characters shorthand of the decimal value.
	*/
	toHex(t) {
		let { r, g: e, b: s, a: n } = this;
		return [r, e, s] = [
			r,
			e,
			s
		].map((g) => i(g * 255)), n = i(n * 100) / 100, n === 1 ? R(r, e, s, t) : C(r, e, s, n, t);
	}
	/**
	* Returns the CSS valid hexadecimal vaue of the colour. When the parameter is *true*
	* it will find a 3 characters shorthand of the value.
	*/
	toHexString(t) {
		return `#${this.toHex(t)}`;
	}
	/**
	* Returns the HEX8 value of the colour.
	*/
	toHex8(t) {
		let { r, g: e, b: s, a: n } = this;
		return [r, e, s] = [
			r,
			e,
			s
		].map((g) => i(g * 255)), n = i(n * 100) / 100, n === 1 ? R(r, e, s, t) : C(r, e, s, n, t);
	}
	/**
	* Returns the HEX8 value of the colour.
	*/
	toHex8String(t) {
		return `#${this.toHex8(t)}`;
	}
	/**
	* Returns the colour as a HSVA object.
	*/
	toHsv() {
		const { r: t, g: r, b: e, a: s } = this, { h: n, s: g, v: a } = q(t, r, e);
		return {
			h: n,
			s: g,
			v: a,
			a: s
		};
	}
	/**
	* Returns the colour as an HSLA object.
	*/
	toHsl() {
		const { r: t, g: r, b: e, a: s } = this, { h: n, s: g, l: a } = G(t, r, e);
		return {
			h: n,
			s: g,
			l: a,
			a: s
		};
	}
	/**
	* Returns the HSLA values concatenated into a CSS3 Module format string.
	* * `hsl(150, 100%, 50%)`
	* * `hsla(150, 100%, 50%, 0.5)`
	*/
	toHslString() {
		let { h: t, s: r, l: e, a: s } = this.toHsl();
		return t = i(t * 360), r = i(r * 100), e = i(e * 100), s = i(s * 100) / 100, s === 1 ? `hsl(${t}, ${r}%, ${e}%)` : `hsla(${t}, ${r}%, ${e}%, ${s})`;
	}
	/**
	* Returns the HSLA values concatenated into a CSS4 Module format string.
	* * `hsl(150deg 100% 50%)`
	* * `hsl(150deg 100% 50% / 50%)`
	*/
	toHslCSS4String() {
		let { h: t, s: r, l: e, a: s } = this.toHsl();
		t = i(t * 360), r = i(r * 100), e = i(e * 100), s = i(s * 100);
		const n = s < 100 ? ` / ${i(s)}%` : "";
		return `hsl(${t}deg ${r}% ${e}%${n})`;
	}
	/**
	* Returns the colour as an HWBA object.
	*/
	toHwb() {
		const { r: t, g: r, b: e, a: s } = this, { h: n, w: g, b: a } = j(t, r, e);
		return {
			h: n,
			w: g,
			b: a,
			a: s
		};
	}
	/**
	* Returns the HWBA values concatenated into a string.
	*/
	toHwbString() {
		let { h: t, w: r, b: e, a: s } = this.toHwb();
		t = i(t * 360), r = i(r * 100), e = i(e * 100), s = i(s * 100);
		const n = s < 100 ? ` / ${i(s)}%` : "";
		return `hwb(${t}deg ${r}% ${e}%${n})`;
	}
	/**
	* Sets the alpha value of the current colour.
	*/
	setAlpha(t) {
		return typeof t != "number" ? this : (this.a = N(t), this);
	}
	/**
	* Saturate the colour with a given amount.
	*/
	saturate(t) {
		if (typeof t != "number") return this;
		const { h: r, s: e, l: s } = this.toHsl(), { r: n, g, b: a } = S(r, A(e + t / 100), s);
		return Object.assign(this, {
			r: n,
			g,
			b: a
		}), this;
	}
	/**
	* Desaturate the colour with a given amount.
	*/
	desaturate(t) {
		return typeof t == "number" ? this.saturate(-t) : this;
	}
	/**
	* Completely desaturates a colour into greyscale.
	* Same as calling `desaturate(100)`
	*/
	greyscale() {
		return this.saturate(-100);
	}
	/**
	* Increase the colour lightness with a given amount.
	*/
	lighten(t) {
		if (typeof t != "number") return this;
		const { h: r, s: e, l: s } = this.toHsl(), { r: n, g, b: a } = S(r, e, A(s + t / 100));
		return Object.assign(this, {
			r: n,
			g,
			b: a
		}), this;
	}
	/**
	* Decrease the colour lightness with a given amount.
	*/
	darken(t) {
		return typeof t == "number" ? this.lighten(-t) : this;
	}
	/**
	* Spin takes a positive or negative amount within [-360, 360] indicating the change of hue.
	* Values outside of this range will be wrapped into this range.
	*/
	spin(t) {
		if (typeof t != "number") return this;
		const { h: r, s: e, l: s } = this.toHsl(), { r: n, g, b: a } = S(A((r * 360 + t) % 360 / 360), e, s);
		return Object.assign(this, {
			r: n,
			g,
			b: a
		}), this;
	}
	/** Returns a clone of the current `Color` instance. */
	clone() {
		return new rr(this);
	}
	/**
	* Returns the colour value in CSS valid string format.
	*/
	toString(t) {
		const { format: r } = this;
		return r === "hex" ? this.toHexString(t) : r === "hsl" ? this.toHslString() : r === "hwb" ? this.toHwbString() : this.toRgbString();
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
	static Color = rr;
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
		const half = rr.roundPart((lightSteps - (lightSteps % 2 ? 1 : 0)) / 2);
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
				const newColor = new rr({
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
	blueLabel: "Blue"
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
// src/ts/util/isValidJSON.ts
/**
* Check if a string is valid JSON string.
*
* @param str the string input
* @returns the query result
*/
const isValidJSON = (str) => {
	/* istanbul ignore next @preserve */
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
	let components = ["hex"];
	if (format === "rgb") components = [
		"red",
		"green",
		"blue",
		"alpha"
	];
	else if (format === "hsl") components = [
		"hue",
		"saturation",
		"lightness",
		"alpha"
	];
	else if (format === "hwb") components = [
		"hue",
		"whiteness",
		"blackness",
		"alpha"
	];
	components.forEach((c) => {
		const [C] = format === "hex" ? ["#"] : toUpperCase(c).split("");
		const cID = `color_${format}_${c}_${id}`;
		const formatLabel = componentLabels[`${c}Label`];
		const cInputLabel = createElement({ tagName: "label" });
		setAttribute(cInputLabel, "for", cID);
		cInputLabel.append(createElement({
			tagName: "span",
			ariaHidden: "true",
			innerText: `${C}:`
		}), createElement({
			tagName: "span",
			className: vHidden,
			innerText: formatLabel
		}));
		const cInput = createElement({
			tagName: "input",
			id: cID,
			type: format === "hex" ? "text" : "number",
			value: c === "alpha" ? "100" : "0",
			className: `color-input ${c}`,
			autocomplete: "off",
			spellcheck: false
		});
		let max = "100";
		let step = "1";
		if (c !== "alpha") {
			if (format === "rgb") {
				max = "255";
				step = "1";
			} else if (c === "hue") {
				max = "360";
				step = "1";
			}
		}
		ObjectAssign(cInput, {
			min: "0",
			max,
			step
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
	const { hueLabel, alphaLabel, lightnessLabel, saturationLabel, whitenessLabel, blacknessLabel } = componentLabels;
	const max1 = format === "hsl" ? 360 : 100;
	const max2 = format === "hsl" ? 100 : 360;
	const max3 = 100;
	let ctrl1Label = format === "hsl" ? `${hueLabel} & ${lightnessLabel}` : `${lightnessLabel} & ${saturationLabel}`;
	ctrl1Label = format === "hwb" ? `${whitenessLabel} & ${blacknessLabel}` : ctrl1Label;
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
			className: `visual-control visual-control${i}`
		}));
		const knob = createElement({
			tagName: "div",
			className: `${c} knob`,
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
	const { input, format, componentLabels } = self;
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
	let finalClass = menuClass;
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
		if (x instanceof rr) {
			value = x.toHexString();
			label = value;
		}
		const isActive = new rr(x instanceof rr ? x : value, format).toString() === getAttribute(input, "value");
		const option = createElement({
			tagName: "li",
			className: `color-option${isActive ? " active" : ""}`,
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
	const { nonColors } = rr;
	const { toggleLabel, pickerLabel, formatLabel, hexLabel } = componentLabels;
	self.color = new rr(nonColors.includes(colorValue) ? "#fff" : colorValue, format);
	const formatString = format === "hex" ? hexLabel : toUpperCase(format);
	const pickerBtn = createElement({
		id: `picker-btn-${id}`,
		tagName: "button",
		type: "button",
		className: "picker-toggle btn-appearance",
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
	/* istanbul ignore else @preserve */
	if (colorKeywords || colorPresets) {
		const presetsDropdown = createElement({
			tagName: "div",
			className: "color-dropdown scrollable menu"
		});
		if (colorPresets) presetsDropdown.append(getColorMenu(self, colorPresets, "color-options"));
		/* istanbul ignore else @preserve */
		if (colorKeywords && colorKeywords.length) presetsDropdown.append(getColorMenu(self, colorKeywords, "color-defaults"));
		const presetsBtn = createElement({
			tagName: "button",
			type: "button",
			className: "menu-toggle btn-appearance",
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
	/* istanbul ignore else @preserve */
	if (colorKeywords && nonColors.includes(colorValue)) self.value = colorValue;
	setAttribute(input, tabindex, "-1");
};
// package.json
var version = "2.0.4";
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
const { roundPart, nonColors } = rr;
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
	/* istanbul ignore else @preserve */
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
	/* istanbul ignore else @preserve */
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
	/* istanbul ignore else @preserve */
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
	/* istanbul ignore else @preserve */
	if (!hasClass(parent, "open")) addClass(parent, "open");
	/* istanbul ignore else @preserve */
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
		/* istanbul ignore else @preserve */
		if (menuToggle) setAttribute(menuToggle, tabindex, "0");
	}
	setAttribute(nextBtn, ariaExpanded, "true");
	/* istanbul ignore else @preserve */
	if (activeBtn) setAttribute(activeBtn, ariaExpanded, "false");
};
/**
* Color Picker Web Component
*
* @see http://thednp.github.io/color-picker
*/
var ColorPicker = class {
	static Color = rr;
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
		/* istanbul ignore else @preserve */
		if (isArray(colorLabels) && colorLabels.length === 17) translatedColorLabels = colorLabels;
		else if (isString(colorLabels) && colorLabels.split(",").length === 17) translatedColorLabels = colorLabels.split(",");
		ObjectAssign(this.colorLabels, ObjectFromEntries(translatedColorLabels.map((c, i) => [colorNames[i], c])));
		const tempComponentLabels = isString(componentLabels) && isValidJSON(componentLabels) ? JSON.parse(componentLabels) : componentLabels;
		this.componentLabels = ObjectAssign({ ...colorPickerLabels }, tempComponentLabels);
		this.color = new rr(input.value || "#fff", format);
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
		return inputValue !== "" && new rr(inputValue).isValid;
	}
	/** Returns the colour appearance, usually the closest colour name for the current value. */
	get appearance() {
		const { colorLabels, hsl, hsv, format } = this;
		const hue = roundPart(hsl.h * 360);
		const saturationSource = format === "hsl" ? hsl.s : hsv.s;
		const saturation = roundPart(saturationSource * 100);
		const lightness = roundPart(hsl.l * 100);
		const hsvl = hsv.v * 100;
		let colorName = "black";
		/* istanbul ignore else @preserve */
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
	}
	/** Updates `ColorPicker` visuals. */
	updateVisuals() {
		const { controlPositions, visuals } = this;
		const [v1, v2, v3] = visuals;
		const { offsetHeight } = v1;
		const hue = controlPositions.c2y / offsetHeight;
		const { r, g, b } = new rr({
			h: hue * 360,
			s: 100,
			l: 50
		}).toRgb();
		const whiteGrad = "linear-gradient(rgb(255,255,255) 0%, rgb(255,255,255) 100%)";
		const alpha = 1 - controlPositions.c3y / offsetHeight;
		const roundA = roundPart(alpha * 100) / 100;
		const fill = new rr({
			h: hue * 360,
			s: 100,
			l: 50,
			a: alpha
		}).toRgbString();
		const hueGradient = `linear-gradient(
      rgb(255,0,0) 0%, rgb(255,255,0) 16.67%,
      rgb(0,255,0) 33.33%, rgb(0,255,255) 50%,
      rgb(0,0,255) 66.67%, rgb(255,0,255) 83.33%,
      rgb(255,0,0) 100%)`;
		setElementStyle(v1, { background: `linear-gradient(rgba(0,0,0,0) 0%, rgba(0,0,0,${roundA}) 100%),
      linear-gradient(to right, rgba(255,255,255,${roundA}) 0%, ${fill} 100%),
      ${whiteGrad}` });
		setElementStyle(v2, { background: hueGradient });
		setElementStyle(v3, { background: `linear-gradient(rgba(${r},${g},${b},1) 0%,rgba(${r},${g},${b},0) 100%)` });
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
		/* istanbul ignore else @preserve */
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
		/* istanbul ignore next @preserve */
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
		const allSiblings = parentElement ? [...parentElement.children] : /* istanbul ignore next @preserve */ [];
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
		const newOption = (getAttribute(target, "data-value") || /* istanbul ignore next @preserve */ "").trim();
		/* istanbul ignore next @preserve */
		if (!newOption.length) return;
		const currentActive = querySelector("li.active", colorMenu);
		let newColor = newOption;
		newColor = nonColors.includes(newColor) ? "white" : newColor;
		newColor = newColor === "transparent" ? /* istanbul ignore next @preserve */ "rgba(0,0,0,0)" : newColor;
		const { r, g, b, a } = new rr(newColor);
		ObjectAssign(this.color, {
			r,
			g,
			b,
			a
		});
		this.update();
		/* istanbul ignore else @preserve */
		if (currentActive !== target) {
			/* istanbul ignore else @preserve */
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
		/* istanbul ignore next @preserve */
		if (e.button !== 0) return;
		const { target, pageX, pageY } = e;
		const { colorMenu, visuals, controlKnobs } = this;
		const [v1, v2, v3] = visuals;
		const [c1, c2, c3] = controlKnobs;
		const visual = controlKnobs.includes(target) ? target.previousElementSibling : target;
		const visualRect = getBoundingClientRect(visual);
		const html = getDocumentElement(v1);
		const offsetX = pageX - html.scrollLeft - visualRect.left;
		const offsetY = pageY - html.scrollTop - visualRect.top;
		/* istanbul ignore else @preserve */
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
		/* istanbul ignore else @preserve */
		if (colorMenu) {
			const currentActive = querySelector("li.active", colorMenu);
			/* istanbul ignore if @preserve */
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
	};
	/**
	* The `ColorPicker` *touchmove* / *mousemove* events listener for control knobs.
	*
	* @param {PointerEvent} e
	*/
	pointerMove = (e) => {
		const { dragElement, visuals } = this;
		const [v1, v2, v3] = visuals;
		const { pageX, pageY } = e;
		if (!dragElement) return;
		const controlRect = getBoundingClientRect(dragElement);
		const win = getDocumentElement(v1);
		const offsetX = pageX - win.scrollLeft - controlRect.left;
		const offsetY = pageY - win.scrollTop - controlRect.top;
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
		const { controlKnobs, visuals } = this;
		const { offsetWidth, offsetHeight } = visuals[0];
		const [c1, c2, c3] = controlKnobs;
		const { activeElement } = getDocument(c1);
		const currentKnob = controlKnobs.find((x) => x === activeElement);
		const yRatio = offsetHeight / 360;
		/* istanbul ignore else @preserve */
		if (currentKnob) {
			let offsetX = 0;
			let offsetY = 0;
			/* istanbul ignore else @preserve */
			if (target === c1) {
				const xRatio = offsetWidth / 100;
				/* istanbul ignore else @preserve */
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
		const { inputs, format, value: currentValue, input, controlPositions, visuals } = this;
		const { activeElement } = getDocument(input);
		const { offsetHeight } = visuals[0];
		const [i1, , , i4] = inputs;
		const [v1, v2, v3, v4] = format === "rgb" ? inputs.map((i) => parseFloat(i.value) / (i === i4 ? 100 : 1)) : inputs.map((i) => parseFloat(i.value) / (i !== i1 ? 100 : 360));
		const isNonColorValue = this.hasNonColor && nonColors.includes(currentValue);
		const alpha = i4 ? v4 : 1 - controlPositions.c3y / offsetHeight;
		/* istanbul ignore else @preserve */
		if (activeElement === input || activeElement && inputs.includes(activeElement)) {
			if (activeElement === input) {
				if (isNonColorValue) colorSource = currentValue === "transparent" ? "rgba(0,0,0,0)" : "rgb(0,0,0)";
				else colorSource = currentValue;
			} else if (format === "hex") colorSource = i1.value;
			else if (format === "hsl") colorSource = {
				h: v1,
				s: v2,
				l: v3,
				a: alpha
			};
			else if (format === "hwb") colorSource = {
				h: v1,
				w: v2,
				b: v3,
				a: alpha
			};
			else colorSource = {
				r: v1,
				g: v2,
				b: v3,
				a: alpha
			};
			const { r, g, b, a } = new rr(colorSource);
			ObjectAssign(this.color, {
				r,
				g,
				b,
				a
			});
			this.setControlPositions();
			this.updateAppearance();
			this.updateInputs();
			this.updateControls();
			this.updateVisuals();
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
		const { controlPositions, visuals } = this;
		const { offsetHeight, offsetWidth } = visuals[0];
		if (X > offsetWidth) offsetX = offsetWidth;
		else if (X >= 0) offsetX = X;
		if (Y > offsetHeight) offsetY = offsetHeight;
		else if (Y >= 0) offsetY = Y;
		const hue = controlPositions.c2y / offsetHeight;
		const saturation = offsetX / offsetWidth;
		const lightness = 1 - offsetY / offsetHeight;
		const alpha = 1 - controlPositions.c3y / offsetHeight;
		const { r, g, b, a } = new rr({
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
		this.updateAppearance();
		this.updateInputs();
		this.updateControls();
		this.updateVisuals();
	}
	/**
	* Updates `ColorPicker` second control:
	* * `hue` for HEX/RGB/HWB;
	* * `saturation` for HSL.
	*
	* @param Y the Y offset
	*/
	changeControl2(Y) {
		const { controlPositions, visuals } = this;
		const { offsetHeight, offsetWidth } = visuals[0];
		let offsetY = 0;
		if (Y > offsetHeight) offsetY = offsetHeight;
		else if (Y >= 0) offsetY = Y;
		const hue = offsetY / offsetHeight;
		const saturation = controlPositions.c1x / offsetWidth;
		const lightness = 1 - controlPositions.c1y / offsetHeight;
		const alpha = 1 - controlPositions.c3y / offsetHeight;
		const { r, g, b, a } = new rr({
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
		this.updateAppearance();
		this.updateInputs();
		this.updateControls();
		this.updateVisuals();
	}
	/**
	* Updates `ColorPicker` last control,
	* the `alpha` channel.
	*
	* @param Y
	*/
	changeAlpha(Y) {
		const { visuals } = this;
		const { offsetHeight } = visuals[0];
		let offsetY = 0;
		if (Y > offsetHeight) offsetY = offsetHeight;
		else if (Y >= 0) offsetY = Y;
		const alpha = 1 - offsetY / offsetHeight;
		this.color.setAlpha(alpha);
		this.controlPositions.c3y = offsetY;
		this.updateAppearance();
		this.updateInputs();
		this.updateControls();
		this.updateVisuals();
	}
	/**
	* Updates `ColorPicker` control positions on:
	* * initialization
	* * window resize
	*/
	update = () => {
		this.updateDropdownPosition();
		this.updateAppearance();
		this.setControlPositions();
		this.updateInputs(true);
		this.updateControls();
		this.updateVisuals();
	};
	/** Updates the open dropdown position on *scroll* event. */
	updateDropdownPosition() {
		const { input, colorPicker, colorMenu } = this;
		const { top, bottom } = getBoundingClientRect(input);
		const { offsetHeight: elHeight } = input;
		const windowHeight = getDocumentElement(input).clientHeight;
		const dropdown = hasClass(colorPicker, "show") ? colorPicker : colorMenu;
		/* istanbul ignore next @preserve */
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
	/** Updates control knobs' positions. */
	setControlPositions() {
		const { visuals, color, hsv } = this;
		const { offsetHeight, offsetWidth } = visuals[0];
		const alpha = color.a;
		const hue = hsv.h;
		const saturation = hsv.s;
		const lightness = hsv.v;
		this.controlPositions.c1x = saturation * offsetWidth;
		this.controlPositions.c1y = (1 - lightness) * offsetHeight;
		this.controlPositions.c2y = hue * offsetHeight;
		this.controlPositions.c3y = (1 - alpha) * offsetHeight;
	}
	/** Update the visual appearance label and control knob labels. */
	updateAppearance() {
		const { componentLabels, color, parent, hsv, hex, format, controlKnobs } = this;
		const { appearanceLabel, hexLabel, valueLabel } = componentLabels;
		let { r, g, b } = color.toRgb();
		const [knob1, knob2, knob3] = controlKnobs;
		const hue = roundPart(hsv.h * 360);
		const alpha = color.a;
		const saturation = roundPart(hsv.s * 100);
		const lightness = roundPart(hsv.v * 100);
		const colorName = this.appearance;
		let colorLabel = `${hexLabel} ${hex.split("").join(" ")}`;
		if (format === "hwb") {
			const { hwb } = this;
			const whiteness = roundPart(hwb.w * 100);
			const blackness = roundPart(hwb.b * 100);
			colorLabel = `HWB: ${hue}°, ${whiteness}%, ${blackness}%`;
			setAttribute(knob1, ariaValueText, `${whiteness}% & ${blackness}%`);
			setAttribute(knob1, ariaValueNow, `${whiteness}`);
			setAttribute(knob2, ariaDescription, `${valueLabel}: ${colorLabel}. ${appearanceLabel}: ${colorName}.`);
			setAttribute(knob2, ariaValueText, `${hue}%`);
			setAttribute(knob2, ariaValueNow, `${hue}`);
		} else {
			[r, g, b] = [
				r,
				g,
				b
			].map(roundPart);
			colorLabel = format === "hsl" ? `HSL: ${hue}°, ${saturation}%, ${lightness}%` : colorLabel;
			colorLabel = format === "rgb" ? `RGB: ${r}, ${g}, ${b}` : colorLabel;
			setAttribute(knob1, ariaValueText, `${lightness}% & ${saturation}%`);
			setAttribute(knob1, ariaValueNow, `${lightness}`);
			setAttribute(knob2, ariaDescription, `${valueLabel}: ${colorLabel}. ${appearanceLabel}: ${colorName}.`);
			setAttribute(knob2, ariaValueText, `${hue}°`);
			setAttribute(knob2, ariaValueNow, `${hue}`);
		}
		const alphaValue = roundPart(alpha * 100);
		setAttribute(knob3, ariaValueText, `${alphaValue}%`);
		setAttribute(knob3, ariaValueNow, `${alphaValue}`);
		const newColor = color.toString();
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
	*/
	updateInputs(isPrevented) {
		const { value: oldColor, format, inputs, color, hsl } = this;
		const [i1, i2, i3, i4] = inputs;
		const alpha = roundPart(color.a * 100);
		const hue = roundPart(hsl.h * 360);
		let newColor = color.toString();
		/* istanbul ignore else @preserve */
		if (format === "hex") {
			newColor = this.color.toHexString(true);
			i1.value = this.hex;
		} else if (format === "hsl") {
			const lightness = roundPart(hsl.l * 100);
			const saturation = roundPart(hsl.s * 100);
			newColor = this.color.toHslString();
			i1.value = `${hue}`;
			i2.value = `${saturation}`;
			i3.value = `${lightness}`;
			i4.value = `${alpha}`;
		} else if (format === "hwb") {
			const { w, b } = this.hwb;
			const whiteness = roundPart(w * 100);
			const blackness = roundPart(b * 100);
			newColor = this.color.toHwbString();
			i1.value = `${hue}`;
			i2.value = `${whiteness}`;
			i3.value = `${blackness}`;
			i4.value = `${alpha}`;
		} else if (format === "rgb") {
			let { r, g, b } = this.rgb;
			[r, g, b] = [
				r,
				g,
				b
			].map(roundPart);
			newColor = this.color.toRgbString();
			i1.value = `${r}`;
			i2.value = `${g}`;
			i3.value = `${b}`;
			i4.value = `${alpha}`;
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
		/* istanbul ignore next @preserve */
		if (!this.isOpen) return;
		const { pickerToggle, menuToggle, colorPicker, colorMenu, parent, input } = this;
		const openPicker = hasClass(colorPicker, "show");
		const openDropdown = openPicker ? colorPicker : colorMenu;
		const relatedBtn = openPicker ? pickerToggle : menuToggle;
		const animationDuration = openDropdown && getElementTransitionDuration(openDropdown);
		this.value = this.color.toString(true);
		/* istanbul ignore else @preserve */
		if (openDropdown) {
			removeClass(openDropdown, "show");
			setAttribute(relatedBtn, ariaExpanded, "false");
			setTimeout(() => {
				removePosition(openDropdown);
				/* istanbul ignore else @preserve */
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