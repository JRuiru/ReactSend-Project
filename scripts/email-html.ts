/**
 * The one finish every rendered email goes through before it is deployed, previewed or test-sent:
 * React's escaping undone inside merge tags, Outlook's ghost table round the content column, then the
 * Gmail dark-mode guard (gmail-dark-mode.ts).
 */
import { gmailDarkMode } from "./gmail-dark-mode";
import { unescapeTemplateTags } from "./klaviyo-tags";

export function finishEmailHtml(rendered: string): string {
  return gmailDarkMode(outlookGhostTable(unescapeTemplateTags(rendered)));
}

const COLUMN_WIDTH = 600;

/**
 * The content column (EmailLayout's `email-container`) is `width:100%; max-width:600px`, and Outlook on
 * Windows ignores max-width, so it would run the column across the whole window. A 600px table that
 * only Outlook reads (`<!--[if mso]>`) holds it to the column's width there; every other client sees
 * comments.
 */
export function outlookGhostTable(html: string): string {
  const open = html.search(/<table\b[^>]*\bclass="[^"]*\bemail-container\b/);
  if (open < 0) throw new Error('outlookGhostTable: the email has no <table class="email-container">');
  if (html.lastIndexOf("<!--[if mso]>", open) > html.lastIndexOf("</table>", open)) return html; // done already
  const tags = /<table\b|<\/table>/g;
  tags.lastIndex = open;
  let depth = 0;
  let close = -1;
  for (let m = tags.exec(html); m; m = tags.exec(html)) {
    depth += m[0] === "</table>" ? -1 : 1;
    if (depth === 0) {
      close = m.index + m[0].length;
      break;
    }
  }
  if (close < 0) throw new Error("outlookGhostTable: the content column's table never closes");
  const before = `<!--[if mso]><table role="presentation" align="center" width="${COLUMN_WIDTH}" cellpadding="0" cellspacing="0" border="0"><tr><td width="${COLUMN_WIDTH}"><![endif]-->`;
  const after = `<!--[if mso]></td></tr></table><![endif]-->`;
  return html.slice(0, open) + before + html.slice(open, close) + after + html.slice(close);
}
