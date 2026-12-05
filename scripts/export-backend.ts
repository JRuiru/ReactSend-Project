/**
 * Renders the backend's feedback emails (emails/templates/backend) into the backend repo's
 * Docs/email-templates/<name>.html + .txt, the files its push tool uploads to SendGrid
 * (cmh-golang scripts/push-sendgrid-templates.sh) and its test checks against the fields the code
 * sends (internal/feedback/app/templates_test.go). React Email is the source; those files are its
 * output, so the feedback emails share the transactional family's design while keeping the backend's
 * own deploy path. The leading <!-- … --> note of each existing html is kept (the push tool drops it).
 *
 *   npx tsx scripts/export-backend.ts                       # into ../cmh-golang
 *   npx tsx scripts/export-backend.ts ~/cmh-golang-wt-email  # into another checkout
 *
 * Writes files only. Nothing is sent or deployed.
 */
import { render } from "@react-email/render";
import * as fs from "fs";
import * as path from "path";
import { unescapeTemplateTags } from "./klaviyo-tags";

const SRC = path.resolve(__dirname, "../emails/templates/backend");
const repo = path.resolve(process.argv[2] ?? path.resolve(__dirname, "../../cmh-golang"));
const OUT = path.join(repo, "Docs/email-templates");

async function main() {
  if (!fs.existsSync(OUT)) throw new Error(`no ${OUT}: pass the cmh-golang checkout as the first argument`);
  for (const file of fs.readdirSync(SRC).filter((f) => f.endsWith(".tsx"))) {
    const name = file.replace(/\.tsx$/, "");
    const mod = await import(path.join(SRC, file));
    const html = unescapeTemplateTags(await render(mod.default()));
    const text = await render(mod.default(), { plainText: true });
    const htmlPath = path.join(OUT, `${name}.html`);
    const note = fs.existsSync(htmlPath)
      ? (fs.readFileSync(htmlPath, "utf-8").match(/^\s*<!--[\s\S]*?-->\s*/) ?? [""])[0]
      : "";
    fs.writeFileSync(htmlPath, `${note.trimEnd()}${note ? "\n" : ""}${html}\n`);
    fs.writeFileSync(path.join(OUT, `${name}.txt`), `${text.trim()}\n`);
    console.log(`  ✓ ${name} → ${path.relative(process.cwd(), htmlPath)}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
