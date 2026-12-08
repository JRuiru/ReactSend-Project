/**
 * The CSS half of the Gmail dark-mode guard (scripts/gmail-dark-mode.ts puts the classes in place).
 * `u + .body` matches only inside Gmail. The two layers invert Gmail's own invert back; a dark
 * hairline the layers cannot carry is hidden instead of drawn bright. Kept free of imports, so the
 * layout and the scripts can both read it.
 */
export const GMAIL_DARK_MODE_CSS = `
        u + .body .gmail-blend-screen { background: #000000; mix-blend-mode: screen; }
        u + .body .gmail-blend-difference { background: #000000; mix-blend-mode: difference; }
        u + .body .gmail-hide-border { border-color: transparent !important; }
`;
