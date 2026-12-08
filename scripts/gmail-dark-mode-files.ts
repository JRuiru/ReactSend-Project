/**
 * Applies the Gmail dark-mode guard (gmail-dark-mode.ts) to hand-kept HTML email files in place:
 * the Shopify notification templates (~/seemyhealth-shopify-emails), which are pasted into Shopify's
 * admin rather than rendered from React, so they carry the layers in their own source.
 *
 * A snippet (no <body>) gets the layers alone; guard it before inlining it (sync-snippets.sh).
 * Each file gets `class="body"` on its <body>, the Gmail <style> (gmailDarkMode.ts) as the first
 * thing in its <head> after the colour-scheme metas, and the layers. Running it again changes
 * nothing, so it is safe after every edit: re-run it once a template changes, and `--check` fails
 * any file with content the layers do not yet cover.
 *
 *   npx tsx scripts/gmail-dark-mode-files.ts ~/seemyhealth-shopify-emails/snippets/*.liquid
 *   ~/seemyhealth-shopify-emails/scripts/sync-snippets.sh
 *   npx tsx scripts/gmail-dark-mode-files.ts $(find ~/seemyhealth-shopify-emails -name '*.html.liquid')
 *   npx tsx scripts/gmail-dark-mode-files.ts --check $(find ~/seemyhealth-shopify-emails -name '*.html.liquid') ~/seemyhealth-shopify-emails/snippets/*.liquid
 *
 * Writes files only. Nothing is sent or deployed.
 */
import * as fs from "fs";
import { GMAIL_DARK_MODE_CSS } from "../emails/components/gmailDarkMode";
import { gmailDarkMode, gmailDarkModeFragment } from "./gmail-dark-mode";

const MARK = "u + .body .gmail-blend-screen";

export function guardFile(html: string): string {
  // A shared block with no <body> (Shopify's snippets/*.liquid): the layers only, guarded before it
  // is inlined, so the templates' copies and the snippet stay identical (sync-snippets.sh --check).
  if (!/<body\b/i.test(html)) return gmailDarkModeFragment(html);
  let out = html.replace(/<body\b([^>]*)>/i, (tag, attrs: string) => {
    if (/\bclass="[^"]*\bbody\b/.test(attrs)) return tag;
    if (/\bclass="/.test(attrs)) return `<body${attrs.replace(/\bclass="/, 'class="body ')}>`;
    return `<body class="body"${attrs}>`;
  });
  if (!out.includes(MARK)) {
    const style = `  <!-- Gmail's apps ignore color-scheme and invert every colour in dark mode; these layers invert it back (gmail-dark-mode.ts in the React Email repo). -->\n  <style>${GMAIL_DARK_MODE_CSS}  </style>\n`;
    const afterMetas = out.match(/<meta name="supported-color-schemes"[^>]*>\n/);
    out = afterMetas
      ? out.replace(afterMetas[0], afterMetas[0] + style)
      : out.replace(/<\/head>/i, `${style}</head>`);
  }
  return gmailDarkMode(out);
}

function main() {
  const args = process.argv.slice(2);
  const check = args.includes("--check");
  const files = args.filter((a) => a !== "--check");
  if (!files.length) throw new Error("pass the HTML files to guard");
  const stale: string[] = [];
  for (const file of files) {
    const before = fs.readFileSync(file, "utf-8");
    const after = guardFile(before);
    if (after === before) continue;
    stale.push(file);
    if (!check) fs.writeFileSync(file, after);
  }
  if (check && stale.length) {
    console.error(`Not guarded for Gmail dark mode yet:\n  ${stale.join("\n  ")}`);
    process.exit(1);
  }
  console.log(check ? "Every file is guarded." : `Guarded ${stale.length} of ${files.length} files.`);
}

main();
