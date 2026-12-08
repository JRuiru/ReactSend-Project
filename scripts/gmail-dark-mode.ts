/**
 * Makes a rendered email hold its dark design in the Gmail apps' dark mode.
 *
 * Every email here is dark by design and says so (`color-scheme`, a `prefers-color-scheme` block),
 * which Apple Mail and Outlook honour. Gmail on iOS and Android honours neither: in dark mode it runs
 * a "full colour invert" over every colour it can see (inline styles, `bgcolor`, borders, its own
 * `<style>`), so a dark email turns light and its light words dark. It cannot be switched off, so this
 * works around it after React has rendered, in two ways (Rémi Parmentier's technique, as Litmus and
 * Email on Acid now recommend):
 *
 * 1. Undo the invert. Content that is only greys (text, cards, hairlines, the white button) is put
 *    inside two blend layers, `gmail-blend-screen` > `gmail-blend-difference`. Their CSS in
 *    `EmailLayout` is scoped to `u + .body`, which matches only inside Gmail. While Gmail inverts
 *    nothing the layers are the identity; once it inverts, it inverts the layers' black to white too,
 *    the difference layer inverts everything inside straight back, and the screen layer drops the
 *    layers' own ground onto the dark one below. Elsewhere the classes match nothing.
 * 2. Keep the ground. Gmail never inverts a background IMAGE, so the dark backgrounds the layers sit
 *    on (the page, a card holding a photo) also get `background-image: linear-gradient(c, c)` of
 *    their own colour, and `bgcolor` on a table or cell. Every other client draws the same colour.
 *
 * What the layers would spoil is left to Gmail: an image or a gradient (Gmail leaves those alone, so
 * inverting them back would turn them into negatives), and a saturated colour (the difference layer
 * turns it into its complement, where Gmail's own invert barely moves a mid-tone green or orange).
 * Inside those, the light words alone are wrapped, which holds on any ground, and a dark hairline
 * is hidden in Gmail rather than drawn bright.
 *
 * Every deploy and preview path renders through `finishEmailHtml` (email-html.ts), so every template
 * inherits this without knowing about it.
 */
import { parseDocument } from "htmlparser2";
import render from "dom-serializer";
import { Element, Text, isTag, isText, type ChildNode, type ParentNode } from "domhandler";

/** At or below this relative luminance a background is the dark ground (#0a0a0a to about #3a3a3a, the dark tints). */
const DARK_LUMINANCE = 0.1;
/** At or above this a text colour counts as light (#8a8a8a and up). */
const LIGHT_TEXT_LUMINANCE = 0.25;
/** A colour whose channels spread wider than this (of 255) is a colour, not a grey. */
const GREY_SPREAD = 24;

/** Elements that hold phrasing content, where a layer is a span. */
const INLINE_PARENTS = new Set(["p", "h1", "h2", "h3", "h4", "h5", "h6", "a", "span", "b", "strong", "em", "i", "u", "small", "label"]);
/** Table plumbing: nothing may sit between these and their rows or cells. */
const TABLE_PARTS = new Set(["table", "thead", "tbody", "tfoot", "tr"]);
const CELLS = new Set(["td", "th"]);
const SKIPPED = new Set(["head", "style", "script", "title", "img"]);
const BLOCKS = new Set(["table", "div", "p", "h1", "h2", "h3", "h4", "h5", "h6", "ul", "ol", "hr", "center"]);
const EMOJI = /\p{Emoji_Presentation}/u;
/** A template block tag: one that opens, divides or closes a branch (Handlebars; Klaviyo's Django; Shopify's Liquid). */
const BLOCK_TAGS =
  /(\{\{[#/^][^}]*\}\}|\{\{else[^}]*\}\}|\{%-?\s*(?:if|elif|elsif|else|endif|unless|endunless|for|empty|endfor|case|when|endcase|capture|endcapture|with|endwith|comment|endcomment|spaceless|endspaceless)\b[\s\S]*?%\})/;
const BLOCK_TAG = new RegExp(BLOCK_TAGS.source);

type Ground = "dark" | "light";

export function gmailDarkMode(html: string): string {
  if (!/<body[^>]*class="[^"]*\bbody\b/.test(html)) {
    throw new Error('gmailDarkMode: the email has no <body class="body"> for the u + .body selector');
  }
  return gmailDarkModeFragment(html);
}

/**
 * The same over a piece of an email on the dark ground (a hand-kept block inlined into several
 * templates, such as Shopify's complete-your-set snippet), with no <body> of its own to check.
 */
export function gmailDarkModeFragment(html: string): string {
  const doc = parseDocument(html, { decodeEntities: false, lowerCaseAttributeNames: false, recognizeSelfClosing: true });
  visit(doc, "dark", "#ffffff");
  return render(doc, { decodeEntities: false, encodeEntities: false, selfClosingTags: true });
}

/** Walks a parent's children, wrapping each run of children the blend layers can carry. */
function visit(parent: ParentNode, ground: Ground, color: string) {
  splitBlockTags(parent);
  const isTablePart = isTag(parent) && TABLE_PARTS.has(parent.name);
  let run: ChildNode[] = [];
  const flush = () => {
    if (run.some(hasContent)) wrapRun(parent, run);
    run = [];
  };
  for (const child of [...parent.children]) {
    if (isText(child) && BLOCK_TAG.test(child.data)) {
      flush(); // a merge-tag block's ends stay outside every layer, so no branch leaves one half-open
      continue;
    }
    if (!isTablePart && carries(child, ground, color)) {
      run.push(child);
      continue;
    }
    if (isText(child) && !child.data.trim()) {
      run.push(child); // whitespace between two wrappable siblings stays inside the run
      continue;
    }
    flush();
    if (!isTag(child) || SKIPPED.has(child.name) || isHidden(child)) continue;
    if (isLayer(child)) continue; // done already: hand-kept HTML run through twice
    const own = groundOf(child);
    if (own === "dark") protectBackground(child);
    if (hasDarkBorder(child)) addClass(child, "gmail-hide-border");
    visit(child, own ?? ground, colorOf(child) ?? color);
  }
  flush();
}

/** Whether the blend layers can carry this node whole, on this ground, in this inherited colour. */
function carries(node: ChildNode, ground: Ground, color: string): boolean {
  if (isText(node)) {
    const words = node.data.replace(/&nbsp;|&#160;/g, " ").trim();
    if (!words || EMOJI.test(words) || !isGrey(color)) return false;
    // On the dark ground anything grey comes back; on a lighter one only light words do.
    return ground === "dark" || (luminance(color) ?? 0) >= LIGHT_TEXT_LUMINANCE;
  }
  if (!isTag(node) || SKIPPED.has(node.name) || isHidden(node) || isLayer(node) || CELLS.has(node.name) || (TABLE_PARTS.has(node.name) && node.name !== "table")) {
    return false;
  }
  return ground === "dark" && greyThroughout(node, color);
}

/** No image, no background image, no emoji, and only greys, in the element and everything inside. */
function greyThroughout(el: Element, inherited: string): boolean {
  if (el.name === "img" || el.name === "svg" || el.name === "video") return false;
  const style = el.attribs.style ?? "";
  if (/url\(|gradient/i.test(style) || el.attribs.background) return false;
  for (const value of colorsIn(el)) if (!isGrey(value)) return false;
  const color = colorOf(el) ?? inherited;
  return el.children.every((c) => {
    if (isText(c)) return !EMOJI.test(c.data) && (!c.data.trim() || isGrey(color));
    if (!isTag(c)) return true;
    return greyThroughout(c, color);
  });
}

/**
 * Splits each text child so that every block tag of SendGrid's Handlebars ({{#if}}, {{else}},
 * {{/if}}), Klaviyo's Django or Shopify's Liquid ({% if %}, {% endif %}) is a text node of its own:
 * those nodes are never wrapped, and the words between them still are.
 */
function splitBlockTags(parent: ParentNode) {
  const children: ChildNode[] = [];
  for (const child of parent.children) {
    if (!isText(child) || !BLOCK_TAG.test(child.data)) {
      children.push(child);
      continue;
    }
    for (const piece of child.data.split(BLOCK_TAGS).filter((p) => p !== "")) {
      const text = new Text(piece);
      text.parent = parent;
      children.push(text);
    }
  }
  parent.children = children;
}

function wrapRun(parent: ParentNode, run: ChildNode[]) {
  // The layers are blocks wherever a block may stand: an inline span paints its blend ground round
  // its line box only, so a block inside it, or a padded button beside it, would be left uncovered.
  // Inside a paragraph or a link (phrasing content) they are spans, unless the run holds a block.
  const inline = isTag(parent) && INLINE_PARENTS.has(parent.name);
  const tag = !inline || run.some((n) => isTag(n) && BLOCKS.has(n.name)) ? "div" : "span";
  const inner = new Element(tag, { class: "gmail-blend-difference" }, run);
  const outer = new Element(tag, { class: "gmail-blend-screen" }, [inner]);
  for (const node of run) node.parent = inner;
  inner.parent = outer;
  outer.parent = parent;
  const at = parent.children.indexOf(run[0]);
  parent.children.splice(at, run.length, outer);
}

function hasContent(node: ChildNode): boolean {
  if (isText(node)) return node.data.replace(/&nbsp;|&#160;/g, " ").trim().length > 0;
  return isTag(node) && (node.name === "hr" || /border/i.test(node.attribs.style ?? "") || node.children.some(hasContent));
}

/** The ground an element draws itself, or nil when it draws none (transparent, no background). */
function groundOf(el: Element): Ground | undefined {
  const style = el.attribs.style ?? "";
  const shorthand = declaration(style, "background");
  if (shorthand && /gradient|url\(/i.test(shorthand)) return "dark"; // an image ground: overlays on photos
  const value = declaration(style, "background-color") ?? shorthand ?? el.attribs.bgcolor;
  const lum = value ? luminance(value) : undefined;
  if (lum === undefined) return undefined;
  return lum <= DARK_LUMINANCE ? "dark" : "light";
}

function protectBackground(el: Element) {
  const style = el.attribs.style ?? "";
  const color = declaration(style, "background-color");
  // A translucent colour (a shade over a photo) would paint twice, once as colour and once as image.
  if (!color || isTranslucent(color) || /background-image\s*:/i.test(style)) return;
  el.attribs.style = `${style.replace(/;\s*$/, "")};background-image:linear-gradient(${color},${color})`;
  if ((el.name === "table" || el.name === "td" || el.name === "body") && /^#[0-9a-f]{3,6}$/i.test(color)) {
    el.attribs.bgcolor = color;
  }
}

/**
 * A dark hairline (grey or a dark tint) on an element the layers cannot carry (a card holding a photo, the header
 * beside the logo) would come out of Gmail's invert as a bright outline, and a border cannot be
 * given an image. Inside Gmail it is hidden instead: a dark line on a dark card was barely there.
 */
function hasDarkBorder(el: Element): boolean {
  const style = el.attribs.style ?? "";
  return [...style.matchAll(/(?:^|;)\s*border[\w-]*\s*:\s*([^;]+)/gi)].some((m) =>
    [...m[1].matchAll(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi)].some((c) => (luminance(c[0]) ?? 1) <= DARK_LUMINANCE),
  );
}

function addClass(el: Element, name: string) {
  const classes = el.attribs.class?.split(/\s+/) ?? [];
  if (classes.includes(name)) return;
  el.attribs.class = el.attribs.class ? `${el.attribs.class} ${name}` : name;
}

function colorOf(el: Element): string | undefined {
  return declaration(el.attribs.style ?? "", "color") ?? el.attribs.color;
}

function declaration(style: string, property: string): string | undefined {
  const match = style.match(new RegExp(`(?:^|;)\\s*${property}\\s*:\\s*([^;]+)`, "i"));
  return match?.[1].trim();
}

/** Every colour an element's own style or attributes name. */
function colorsIn(el: Element): string[] {
  const found = [...(el.attribs.style ?? "").matchAll(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi)].map((m) => m[0]);
  for (const attr of ["bgcolor", "color"]) if (el.attribs[attr]) found.push(el.attribs[attr]);
  return found;
}

function isLayer(el: Element): boolean {
  return (el.attribs.class ?? "").split(/\s+/).includes("gmail-blend-screen");
}

function isHidden(el: Element): boolean {
  return /display\s*:\s*none/i.test(el.attribs.style ?? "") || el.attribs["data-skip-in-text"] === "true";
}

/** A solid grey. A translucent colour is never one: what Gmail makes of rgba() is not ours to undo. */
function isGrey(value: string): boolean {
  if (isTranslucent(value)) return false;
  const rgb = channels(value);
  return !!rgb && Math.max(...rgb) - Math.min(...rgb) <= GREY_SPREAD;
}

function isTranslucent(value: string): boolean {
  return /^rgba\([^)]*,\s*0?\.\d+\s*\)$/i.test(value.trim()) || /^#[0-9a-f]{8}$/i.test(value.trim());
}

/** WCAG relative luminance of a #rgb, #rrggbb or rgb()/rgba() colour; nil for anything else. */
function luminance(value: string): number | undefined {
  const rgb = channels(value);
  if (!rgb) return undefined;
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function channels(value: string): number[] | undefined {
  const v = value.trim();
  const hex = v.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i)?.[1];
  if (hex) {
    const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
    return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
  }
  const fn = v.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (fn) return [fn[1], fn[2], fn[3]].map(Number);
  if (/^(white)$/i.test(v)) return [255, 255, 255];
  if (/^(black)$/i.test(v)) return [0, 0, 0];
  return undefined;
}
