/**
 * The one finish every rendered email goes through before it is deployed, previewed or test-sent:
 * React's escaping undone inside merge tags, then the Gmail dark-mode guard (gmail-dark-mode.ts).
 */
import { gmailDarkMode } from "./gmail-dark-mode";
import { unescapeTemplateTags } from "./klaviyo-tags";

export function finishEmailHtml(rendered: string): string {
  return gmailDarkMode(unescapeTemplateTags(rendered));
}
