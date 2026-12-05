import { Html, Head, Body, Container, Preview, Section } from "@react-email/components";
import * as React from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { GMAIL_DARK_MODE_CSS } from "./gmailDarkMode";

interface EmailLayoutProps {
  preview: string;
  title?: string;
  /** Passed to the footer; SendGrid templates use `transactional` instead of setting these by hand. */
  year?: string;
  supportEmail?: string;
  /** A marketing (Klaviyo) email: the footer carries unsubscribe, preferences and the postal address. */
  marketing?: boolean;
  children: React.ReactNode;
}

export const EmailLayout = ({ preview, title, year, supportEmail, marketing, children }: EmailLayoutProps) => (
  <Html>
    <Head>
      {/* Dark by design in every scheme: a client that honours these draws it as it is, never inverted. */}
      <meta name="color-scheme" content="light dark" />
      <meta name="supported-color-schemes" content="light dark" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
      />
      {/*
        Gmail's apps (iOS, Android) ignore color-scheme and invert every inline colour in dark mode.
        `u + .body` matches only inside Gmail; scripts/gmail-dark-mode.ts puts these two layers round
        everything grey (they invert Gmail's invert back) and gives the dark ground under them an
        image of its own colour, which Gmail never inverts. Kept in a <style> of its own, so a rule
        another client chokes on cannot take it down.
      */}
      <style dangerouslySetInnerHTML={{ __html: GMAIL_DARK_MODE_CSS }} />
      <style dangerouslySetInnerHTML={{ __html: `
        :root { color-scheme: light dark; supported-color-schemes: light dark; }
        .force-white p, .force-white span, .force-white td,
        .force-white h1, .force-white h2, .force-white h3 {
          color: #ffffff !important;
        }
        /* Apple Mail, iOS Mail, Outlook apps: the same dark design, never a lightened one. */
        @media (prefers-color-scheme: dark) {
          body, .body, .email-bg, .outer-bg, .email-container { background-color: #0a0a0a !important; }
          .primary-btn { color: #0a0a0a !important; background-color: #ffffff !important; }
        }
        /* Outlook.com's dark mode marks what it recoloured with data-ogsc (text) and data-ogsb (backgrounds). */
        [data-ogsb] body, [data-ogsb] .body, [data-ogsb] .email-bg, [data-ogsb] .outer-bg,
        [data-ogsb] .email-container { background-color: #0a0a0a !important; }
        [data-ogsc] .primary-btn { color: #0a0a0a !important; }
        [data-ogsb] .primary-btn { background-color: #ffffff !important; }
        @media only screen and (max-width: 600px) {
          .email-container {
            padding: 24px 16px !important;
            border-radius: 0 !important;
            margin: 0 !important;
            max-width: 100% !important;
            width: 100% !important;
          }
          .email-bg {
            padding: 0 !important;
          }
          table, td, div, p, a, span {
            max-width: 100% !important;
            word-break: break-word !important;
          }
          img {
            max-width: 100% !important;
            height: auto !important;
          }
          .metric-value { font-size: 20px !important; }
          .metric-label { font-size: 9px !important; letter-spacing: 1px !important; }
          .metric-delta { font-size: 11px !important; }
          .mood-number { font-size: 22px !important; }
          .mood-emoji { font-size: 26px !important; }
          .goal-percent { font-size: 14px !important; }
          .hero-period { font-size: 22px !important; }
          .primary-btn { width: 100% !important; text-align: center !important; }
        }
      `}} />
    </Head>
    <Preview>{preview}</Preview>
    <Body style={main} className="body">
      <Section style={outerBg} className="email-bg">
        <Container style={container} className="email-container">
          <Header title={title} />
          {children}
          <Footer year={year} supportEmail={supportEmail} marketing={marketing} />
        </Container>
      </Section>
    </Body>
  </Html>
);

const main = {
  backgroundColor: "#0a0a0a",
  fontFamily:
    'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  margin: "0",
  padding: "0",
};

const outerBg = {
  backgroundColor: "#0a0a0a",
  padding: "40px 16px",
};

const container = {
  backgroundColor: "#0a0a0a",
  margin: "0 auto",
  padding: "0 40px",
  maxWidth: "560px",
};
