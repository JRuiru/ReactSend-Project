/**
 * Renders SendGrid templates to dist-preview/ with sample merge data filled in, to read them before a
 * deploy, and fails on a template that does not render or uses a field its type is never sent. It
 * also renders each one with EVERY field blank (the backend sends "" for a value it could not
 * resolve) to dist-preview/<key>.blank.html, and fails on text that reads broken that way: a space
 * before a full stop or comma, or empty brackets.
 *
 *   npx tsx scripts/preview.ts                 # every template with a backend type
 *   npx tsx scripts/preview.ts welcome         # just these
 */
import { render } from "@react-email/render";
import * as fs from "fs";
import * as path from "path";
import { assertNoEscapedTags } from "./klaviyo-tags";
import { finishEmailHtml } from "./email-html";

const MAP_PATH = path.resolve(__dirname, "../template-map.json");
// The backend checkout whose generated contract is read: ../../cmh-golang, or CMH_GOLANG_DIR (a
// worktree carrying a contract change not yet merged).
const DOC_PATH = path.resolve(process.env.CMH_GOLANG_DIR ?? path.resolve(__dirname, "../../cmh-golang"), "Docs/sendgrid-templates.md");
const OUT = path.resolve(__dirname, "../dist-preview");

/** The fields the backend sends per type, read from its generated contract. */
function contract(): Record<string, Set<string>> {
  const doc = fs.readFileSync(DOC_PATH, "utf-8");
  const out: Record<string, Set<string>> = {};
  for (const section of doc.split("\n## `").slice(1)) {
    const type = section.slice(0, section.indexOf("`"));
    const fields = section.split("Merge fields:")[1] ?? "";
    // `subject` is added to every send, beside the listed fields.
    out[type] = new Set(["subject", ...[...fields.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1])]);
  }
  return out;
}

/**
 * The handful of Handlebars forms the templates use ({{#if}}…{{else}}…{{/if}}, {{#unless}},
 * {{#equals a "b"}}, {{#each}}, {{x}}, {{{x}}}), evaluated with every field blank: enough to see what
 * a person reads when nothing resolved. Not a general Handlebars.
 */
function renderBlank(tmpl: string): string {
  const block = /\{\{#(if|unless|equals|each)\b[^}]*\}\}((?:(?!\{\{#(?:if|unless|equals|each)\b)[\s\S])*?)\{\{\/\1\}\}/;
  let out = tmpl;
  for (let m = out.match(block); m; m = out.match(block)) {
    const [whole, kind, body] = m;
    const [yes, no = ""] = body.split("{{else}}");
    out = out.replace(whole, kind === "unless" ? yes : kind === "if" ? no : kind === "equals" ? no : "");
  }
  return out.replace(/\{\{\{?\s*\w+\s*\}?\}\}/g, "");
}

function visibleText(html: string): string {
  return html
    .replace(/<head[\s\S]*?<\/head>/i, " ")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#x27;|&quot;|&amp;/g, (e) => ({ "&nbsp;": " ", "&#x27;": "'", "&quot;": '"', "&amp;": "&" })[e] ?? e)
    .replace(/[\u200b-\u200f\u034f\ufeff\u00ad\u2060]/g, "")
    .replace(/\s+/g, " ");
}

const BROKEN = [
  { re: /\w \s*[.,](?!\w)/, why: "a space before a full stop or comma" },
  { re: /\(\s*\)/, why: "empty brackets" },
];

async function main() {
  const map = JSON.parse(fs.readFileSync(MAP_PATH, "utf-8"));
  const fields = contract();
  const keys = process.argv.slice(2).length
    ? process.argv.slice(2)
    : Object.keys(map).filter((k) => map[k].type);
  fs.mkdirSync(OUT, { recursive: true });
  let failed = 0;
  for (const key of keys) {
    const entry = map[key];
    try {
      const mod = await import(path.resolve(__dirname, `../emails/templates/sendgrid/${entry.module}.tsx`));
      const html: string = finishEmailHtml(await render(mod.default()));
      assertNoEscapedTags(html, key);
      const used = new Set(
        [...html.matchAll(/\{\{\{?\s*(?:#if |#unless |\/if|\/unless|else)?\s*(\w+)?/g)]
          .map((m) => m[1])
          .filter((f): f is string => !!f && !["if", "unless", "else"].includes(f)),
      );
      const sent = fields[entry.type] ?? new Set<string>();
      const unsent = [...used].filter((f) => !sent.has(f));
      if (!fields[entry.type]) throw new Error(`type ${entry.type} is not in the backend contract (${DOC_PATH})`);
      if (unsent.length) throw new Error(`uses fields ${entry.type} never sends, by ${DOC_PATH}: ${unsent.join(", ")} (set CMH_GOLANG_DIR to the backend checkout this template is written for)`);
      const sample = html.replace(/\{\{\{?(\w+)\}?\}\}/g, (_, f) => `[${f}]`);
      fs.writeFileSync(path.join(OUT, `${key}.html`), sample);
      const blank = renderBlank(html);
      fs.writeFileSync(path.join(OUT, `${key}.blank.html`), blank);
      const text = visibleText(blank);
      for (const { re, why } of BROKEN) {
        const hit = text.match(re);
        if (hit) {
          const at = hit.index ?? 0;
          throw new Error(`with every field blank, ${why}: "…${text.slice(Math.max(0, at - 40), at + 20).trim()}…"`);
        }
      }
      console.log(`  ✓ ${key} (${entry.type})`);
    } catch (err: any) {
      failed++;
      console.error(`  ✗ ${key}: ${err.message}`);
    }
  }
  if (failed) process.exit(1);
}

main();
