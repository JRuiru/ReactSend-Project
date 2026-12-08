/**
 * React escapes quotes and ampersands in text and attributes, so a Klaviyo tag such as
 * {{ person.first_name|default:'there' }} reaches the HTML as {{ person.first_name|default:&#x27;there&#x27; }}
 * and Klaviyo cannot parse it. Undo the escaping inside {{ … }} and {% … %} only; the rest of the
 * HTML keeps React's escaping.
 */
const ENTITIES: Record<string, string> = {
  "&#x27;": "'",
  "&#39;": "'",
  "&quot;": '"',
  "&#x22;": '"',
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
};

export function unescapeKlaviyoTags(html: string): string {
  return html.replace(/\{\{[\s\S]*?\}\}|\{%[\s\S]*?%\}/g, (tag) =>
    tag.replace(/&#x27;|&#39;|&quot;|&#x22;|&amp;|&lt;|&gt;/g, (e) => ENTITIES[e]),
  );
}

/**
 * The same for SendGrid's Handlebars: `{{#equals device_1_name "Ring One"}}` reaches the HTML as
 * `&quot;Ring One&quot;`, which SendGrid cannot parse. Only {{ … }} is touched.
 */
export const unescapeTemplateTags = unescapeKlaviyoTags;

/** Fails a render that still carries an escaped tag, so a deploy never ships one. */
export function assertNoEscapedTags(html: string, name: string) {
  const bad = html.match(/\{\{[^}]*&#?\w+;[^}]*\}\}|\{%[^%]*&#?\w+;[^%]*%\}/);
  if (bad) throw new Error(`${name}: escaped Klaviyo tag after unescape: ${bad[0]}`);
}
