import * as React from "react";

interface PrimaryButtonProps {
  href: string;
  children: React.ReactNode;
}

/**
 * The white pill, full width of its column at every size. A table cell carries the width and the
 * white ground, so a client that drops the <style> block or ignores width on a link (Gmail's app drew
 * the old inline-block link at about 60%) still draws it full width; the link inside fills the cell
 * with its padding inside its width (border-box), so it is never wider than the column.
 *
 * Dark mode: Apple Mail darkened this pill's white to the ground while EmailLayout's dark-mode rule
 * kept its words dark, so the button vanished. That rule (and Outlook.com's `[data-ogsb]` one) now
 * paints the white as a background image too, which no client's dark mode recolours. Inline it stays
 * a colour only: Gmail inverts text but never images, so an inline white image would leave Gmail's
 * inverted (light) words on a white pill. Gmail inverts the pill and its words together instead.
 */
export const PrimaryButton = ({ href, children }: PrimaryButtonProps) => (
  <table role="presentation" width="100%" cellPadding={0} cellSpacing={0} border={0} style={buttonTable}>
    <tbody>
      <tr>
        <td align="center" {...LEGACY_WHITE} className="primary-btn-cell" style={buttonCell}>
          <a href={href} target="_blank" className="primary-btn" style={button}>
            {children}
          </a>
        </td>
      </tr>
    </tbody>
  </table>
);

/** `bgcolor`, which React's types leave off <td>: what Outlook and older clients read for the ground. */
const LEGACY_WHITE = { bgcolor: "#ffffff" } as Record<string, string>;

const buttonTable = { width: "100%", borderCollapse: "separate" as const };

const buttonCell = {
  backgroundColor: "#ffffff",
  borderRadius: "50px",
  textAlign: "center" as const,
};

const button = {
  backgroundColor: "#ffffff",
  color: "#0a0a0a",
  padding: "14px 16px",
  borderRadius: "50px",
  fontSize: "14px",
  fontWeight: "600" as const,
  lineHeight: "20px",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "block",
  width: "100%",
  maxWidth: "100%",
  boxSizing: "border-box" as const,
  letterSpacing: "0.5px",
  textTransform: "uppercase" as const,
  msoLineHeightRule: "exactly",
};
