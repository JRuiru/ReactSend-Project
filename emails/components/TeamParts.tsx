/** Small pieces the backend's team emails (emails/templates/backend) share. */
import * as React from "react";

/** `{{#if name}}{{name}}{{else}}(fallback){{/if}}`, the fallback dimmed. */
export const OrElse = ({ name, fallback }: { name: string; fallback: string }) => (
  <>
    {`{{#if ${name}}}`}
    {`{{${name}}}`}
    {"{{else}}"}
    <span style={dim}>{fallback}</span>
    {"{{/if}}"}
  </>
);

/** The sender's address as a mailto link, or why there is none. */
export const SenderEmail = () => (
  <>
    {"{{#if sender_email}}"}
    <a href="mailto:{{sender_email}}" style={link}>
      {"{{sender_email}}"}
    </a>
    {"{{else}}"}
    <span style={dim}>(unknown: replying won't reach them)</span>
    {"{{/if}}"}
  </>
);

export const Mono = ({ children }: { children: React.ReactNode }) => <span style={mono}>{children}</span>;

export const dim = { color: "#6b6b6b" };
export const link = { color: "#f5f5f5", textDecoration: "underline" };
export const mono = { fontFamily: '"SF Mono", Menlo, Consolas, monospace', fontSize: "13px" };
export const preWrap = { whiteSpace: "pre-wrap" as const };
