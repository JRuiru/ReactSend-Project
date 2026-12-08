/**
 * The building blocks every SendGrid (transactional) template is made of, so 26 emails read as one
 * family: one layout with the send's year and support address in the footer, one heading, one body
 * text, one details card, one button.
 *
 * Voice: the app's (its toast voice, RingToastReactor and every Words catalogue). A short Title Case
 * heading, the reader greeted by name (Greeting), then one or two warm, human sentences that end in
 * the next step, which is the button. British spelling, no em dashes, no medical-advice tone. A light
 * "Oops" opens a genuine failure only, never a deletion, a payment, a code, account security or
 * anything health-adjacent: those stay calm and kind. A hint is the app's own words (Tips).
 *
 * Every merge field may arrive blank, so no sentence leans on one to make sense.
 */
import { Hr, Img, Link, Section, Text, Row, Column } from "@react-email/components";
import * as React from "react";
import { EmailLayout } from "./EmailLayout";
import { PrimaryButton } from "./PrimaryButton";
import { SUPPORT_EMAIL } from "./links";

/** A merge field, written as SendGrid's handlebars. */
export const field = (name: string) => `{{${name}}}`;

export const TransactionalLayout = ({
  preview,
  title,
  sendsFooterFields = true,
  children,
}: {
  preview: string;
  title?: string;
  /**
   * Whether the sender sends `year` and `support_email` (the notification emails do). The backend's
   * feedback emails send neither, and their test fails a template that reads a field they don't
   * send, so they print the support address as it is and leave the year out.
   */
  sendsFooterFields?: boolean;
  children: React.ReactNode;
}) => (
  <EmailLayout
    preview={preview}
    title={title}
    year={sendsFooterFields ? field("year") : ""}
    supportEmail={sendsFooterFields ? field("support_email") : SUPPORT_EMAIL}
  >
    {children}
  </EmailLayout>
);

/** The small capitals above a heading ("BOOKING CONFIRMED"). */
export const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <Text style={eyebrow}>{children}</Text>
);

export const Heading = ({ children }: { children: React.ReactNode }) => (
  <Text style={heading}>{children}</Text>
);

export const Body = ({ children }: { children: React.ReactNode }) => (
  <Text style={body}>{children}</Text>
);

/** Quieter text: a footnote, a reassurance, an aside. */
export const Small = ({ children }: { children: React.ReactNode }) => (
  <Text style={small}>{children}</Text>
);

/**
 * Label and value rows on a card. A row whose value arrives blank still reads, just empty. The label
 * sits above its value at every width: a side-by-side label column wrapped in a phone's narrow column,
 * and a client that drops the <style> block (Gmail with a non-Google account) could never be told to
 * stack it, so stacked is the only layout and it needs no media query.
 */
export const DetailCard = ({
  rows,
  footnote,
}: {
  rows: Array<[label: string, value: React.ReactNode]>;
  footnote?: React.ReactNode;
}) => (
  <Section style={card} className="email-card">
    {rows.map(([label, value]) => (
      <Section key={label} style={detailRow}>
        <Text style={detailLabel}>{label}</Text>
        <Text style={detailValue}>{value}</Text>
      </Section>
    ))}
    {footnote && <Text style={footnoteText}>{footnote}</Text>}
  </Section>
);

/** One big thing to read out, like a code. */
export const BigValue = ({ children }: { children: React.ReactNode }) => (
  <Section style={bigCard} className="email-card">
    <Text style={bigValue}>{children}</Text>
  </Section>
);

export const Cta = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Section style={ctaCenter}>
    <PrimaryButton href={href}>{children}</PrimaryButton>
  </Section>
);

/** Shown only when the field has a value: `{{#if name}}…{{/if}}`. */
export const IfField = ({ name, children }: { name: string; children: React.ReactNode }) => (
  <>
    {`{{#if ${name}}}`}
    {children}
    {`{{/if}}`}
  </>
);

/**
 * The reader's name, first thing under the heading: "Hi Lina," from `first_name` (every email is sent
 * it), or a plain "Hi," when it arrives blank. Never a stand-in such as "there".
 */
export const Greeting = () => (
  <Text style={greeting}>
    {"{{#if first_name}}Hi {{first_name}},{{else}}Hi,{{/if}}"}
  </Text>
);

/**
 * A run of tips, the email's twin of the app's `Hint` (its teal lightbulb, boxed): helpful, optional
 * guidance, each one a short sentence lifted from the app's own words for the thing it is about.
 */
export const Tips = ({ title = "Tips", tips }: { title?: string; tips: React.ReactNode[] }) => (
  <Section style={tipsCard} className="email-card">
    <Text style={tipsTitle}>{title}</Text>
    {tips.map((tip, i) => (
      <Section key={i} style={tipRow}>
        <Row>
          <Column style={tipMarkCol}>
            <Text style={tipMark}>•</Text>
          </Column>
          <Column>
            <Text style={tipText}>{tip}</Text>
          </Column>
        </Row>
      </Section>
    ))}
  </Section>
);

/**
 * Numbered steps, each a title, a sentence and a link into the app: the welcome's first week. A
 * step's link is a https://links.seemyhealth.ai/… path both apps route.
 */
export const Steps = ({
  steps,
}: {
  steps: Array<{ title: string; text: React.ReactNode; link: { href: string; label: string } }>;
}) => (
  <Section style={stepsWrap}>
    {steps.map((step, i) => (
      <Section key={step.title} style={stepCard} className="email-card">
        <Row>
          <Column style={stepNumberCol}>
            <Text style={stepNumber}>{i + 1}</Text>
          </Column>
          <Column>
            <Text style={stepTitle}>{step.title}</Text>
            <Text style={stepText}>{step.text}</Text>
            <Text style={stepLinkLine}>
              <Link href={step.link.href} style={textLink}>
                {step.link.label}
              </Link>
            </Text>
          </Column>
        </Row>
      </Section>
    ))}
  </Section>
);

/** An underlined link inside a sentence or under a step. */
export const TextLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} style={textLink}>
    {children}
  </Link>
);

export const Divider = () => <Hr style={divider} />;

/** Preformatted text, such as an app log, in a team email. */
export const Pre = ({ children }: { children: React.ReactNode }) => (
  <Section style={preCard} className="email-card">
    <Text style={preText}>{children}</Text>
  </Section>
);

/**
 * A full-width picture at the top of an email. `width`/`height` are the image's real pixel size, so
 * the 560-wide render keeps its ratio; a dark ground shows while it loads and in dark mode.
 */
export const HeroImage = ({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) => (
  <Section style={heroSection}>
    <Img src={src} width="560" height={String(Math.round((560 * height) / width))} alt={alt} style={heroImage} />
  </Section>
);

export const SignOff = ({ children = "The SeeMyHealth team" }: { children?: React.ReactNode }) => (
  <Text style={signOff}>{children}</Text>
);

// ── Styles (the dark palette every template already uses) ──

const eyebrow = {
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#5e5e5e",
  letterSpacing: "3px",
  textTransform: "uppercase" as const,
  margin: "0 0 8px 0",
};

const heading = {
  fontSize: "24px",
  fontWeight: "700" as const,
  color: "#f5f5f5",
  lineHeight: "32px",
  margin: "0 0 12px 0",
};

const body = {
  fontSize: "15px",
  color: "#a3a3a3",
  lineHeight: "24px",
  margin: "0 0 16px 0",
};

const small = {
  fontSize: "13px",
  color: "#6b6b6b",
  lineHeight: "20px",
  margin: "0 0 12px 0",
};

const card = {
  backgroundColor: "#141414",
  borderRadius: "12px",
  padding: "20px",
  border: "1px solid #1a1a1a",
  margin: "8px 0 24px 0",
};

const detailRow = { marginBottom: "14px" };

const detailLabel = {
  fontSize: "10px",
  fontWeight: "600" as const,
  color: "#5e5e5e",
  letterSpacing: "1.5px",
  textTransform: "uppercase" as const,
  margin: "0 0 2px 0",
  lineHeight: "18px",
};

const detailValue = {
  fontSize: "15px",
  color: "#f5f5f5",
  margin: "0",
  fontWeight: "500" as const,
  lineHeight: "22px",
};

const footnoteText = { fontSize: "12px", color: "#6b6b6b", margin: "12px 0 0 0" };

const bigCard = { ...card, textAlign: "center" as const, padding: "28px 16px" };

const bigValue = {
  fontSize: "36px",
  fontWeight: "700" as const,
  color: "#ffffff",
  letterSpacing: "8px",
  margin: "0",
  // A long code breaks rather than pushing the column wider than a phone.
  wordBreak: "break-all" as const,
  fontFamily: '"SF Mono", Menlo, Consolas, monospace',
};

const ctaCenter = { textAlign: "center" as const, margin: "8px 0 24px 0" };

const divider = { borderColor: "#1a1a1a", margin: "28px 0" };

const preCard = { ...card, padding: "16px" };
const preText = {
  fontSize: "12px",
  lineHeight: "18px",
  color: "#d4d4d4",
  margin: "0",
  whiteSpace: "pre-wrap" as const,
  wordBreak: "break-word" as const,
  fontFamily: '"SF Mono", Menlo, Consolas, monospace',
};

const heroSection = { marginBottom: "28px" };
const heroImage = {
  width: "100%",
  height: "auto",
  display: "block" as const,
  borderRadius: "12px",
  backgroundColor: "#141414",
};

const signOff = { fontSize: "15px", color: "#a3a3a3", margin: "24px 0 0 0" };

const greeting = { fontSize: "15px", color: "#f5f5f5", lineHeight: "24px", margin: "0 0 8px 0", fontWeight: "500" as const };

// The app's hint teal, only on the label: the card itself stays in the greys every email uses.
const TEAL = "#2ab3a6";
const tipsCard = { ...card, padding: "20px" };
const tipsTitle = {
  fontSize: "11px",
  fontWeight: "600" as const,
  color: TEAL,
  letterSpacing: "2px",
  textTransform: "uppercase" as const,
  margin: "0 0 12px 0",
};
const tipRow = { marginBottom: "8px" };
const tipMarkCol = { width: "18px", verticalAlign: "top" as const };
const tipMark = { fontSize: "15px", color: TEAL, margin: "0", lineHeight: "22px" };
const tipText = { fontSize: "14px", color: "#d4d4d4", margin: "0", lineHeight: "22px" };

const stepsWrap = { margin: "8px 0 24px 0" };
const stepCard = { ...card, padding: "20px", margin: "0 0 12px 0" };
const stepNumberCol = { width: "44px", verticalAlign: "top" as const };
const stepNumber = {
  fontSize: "22px",
  fontWeight: "700" as const,
  color: "#f5f5f5",
  margin: "0",
  lineHeight: "26px",
};
const stepTitle = { fontSize: "16px", fontWeight: "600" as const, color: "#f5f5f5", margin: "0 0 4px 0", lineHeight: "24px" };
const stepText = { fontSize: "14px", color: "#a3a3a3", margin: "0 0 8px 0", lineHeight: "22px" };
const stepLinkLine = { fontSize: "14px", margin: "0", lineHeight: "22px" };
const textLink = { color: "#f5f5f5", textDecoration: "underline", fontWeight: "500" as const };
