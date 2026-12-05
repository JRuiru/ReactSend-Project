import {
  Text,
  Section,
  Img,
  Row,
  Column,
  Hr,
  Button,
} from "@react-email/components";
import * as React from "react";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";
import { SecondaryButton } from "../../components/SecondaryButton";

import { firstName } from "../../components/klaviyo";
import { PAGES, tagged } from "../../components/links";

export default function SunsetFinalGoodbye() {
  return (
    <EmailLayout marketing preview="Last chance to stay subscribed. We're tidying up our list.">

      {/* ── Badge ── */}
      <Section style={badgeWrapper}>
        <Section style={badge}>
          <Text style={badgeText}>FINAL NOTICE</Text>
        </Section>
      </Section>

      {/* ── Greeting ── */}
      <Section style={greetingSection}>
        <Text style={heading}>This Is Our Last Email</Text>
        <Text style={paragraph}>
          Hi {firstName()}, we asked a few days ago whether you'd like to stay
          subscribed. We haven't heard back, so we'll take you off our list.
        </Text>
      </Section>

      {/* ── Want to Stay Card ── */}
      <Section style={lastChanceCard}>
        <Text style={lastChanceTitle}>Want to Stay?</Text>
        <Text style={lastChanceDesc}>
          Tap the button below and you'll stay on our list. If not, no
          worries. seemyhealth.ai is always here when you want it.
        </Text>
        <Section style={ctaCenter}>
          <PrimaryButton href={tagged(PAGES.shop, "klaviyo", "sunset-2-stay")}>
            Keep Me Subscribed
          </PrimaryButton>
        </Section>
      </Section>

      <Hr style={divider} />

      {/* ── What You'll Miss ── */}
      <Text style={sectionLabel}>WHAT YOU'LL MISS</Text>
      <Text style={sectionHeading}>We'll Miss You Too</Text>

      <Section style={missCard}>
        <Text style={missText}>
          Offers when we run them, news of new devices, device tips and
          what's new in the app.
        </Text>
      </Section>

      <Hr style={divider} />

      {/* ── Italic Note ── */}
      <Text style={italicNote}>
        If we don't hear from you, we'll take you off our list soon. You can
        sign up again any time at seemyhealth.ai.
      </Text>

      <Text style={italicNote}>
        Thank you for being part of SeeMyHealth.
      </Text>

    </EmailLayout>
  );
}

// ── Styles ──

const badgeWrapper = {
  textAlign: "center" as const,
  paddingTop: "32px",
  paddingBottom: "24px",
};

const badge = {
  backgroundColor: "#1f1111",
  border: "1px solid #4d1a1a",
  borderRadius: "50px",
  padding: "8px 20px",
  display: "inline-block" as const,
};

const badgeText = {
  margin: "0",
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#EF4444",
  letterSpacing: "2px",
  textTransform: "uppercase" as const,
};

const greetingSection = {
  marginBottom: "8px",
};

const heading = {
  fontSize: "26px",
  fontWeight: "700" as const,
  color: "#f5f5f5",
  margin: "0 0 12px 0",
};

const paragraph = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#a3a3a3",
  margin: "0 0 8px 0",
};

const sectionLabel = {
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#5e5e5e",
  letterSpacing: "3px",
  textTransform: "uppercase" as const,
  margin: "0 0 8px 0",
};

const sectionHeading = {
  fontSize: "22px",
  fontWeight: "700" as const,
  color: "#f5f5f5",
  margin: "0 0 16px 0",
  letterSpacing: "-0.3px",
};

const divider = {
  borderColor: "#1a1a1a",
  margin: "36px 0",
};

const ctaCenter = {
  textAlign: "center" as const,
  margin: "20px 0 0 0",
};

// ── Last Chance card ──

const lastChanceCard = {
  backgroundColor: "#141414",
  border: "1px solid #4d1a1a",
  borderRadius: "12px",
  padding: "28px 24px",
  textAlign: "center" as const,
  marginTop: "16px",
};

const lastChanceTitle = {
  margin: "0 0 8px 0",
  fontSize: "20px",
  fontWeight: "700" as const,
  color: "#f5f5f5",
};

const lastChanceDesc = {
  margin: "0",
  fontSize: "14px",
  lineHeight: "22px",
  color: "#a3a3a3",
};

// ── What You'll Miss card ──

const missCard = {
  backgroundColor: "#141414",
  borderRadius: "12px",
  padding: "24px",
  border: "1px solid #1a1a1a",
};

const missText = {
  margin: "0",
  fontSize: "15px",
  lineHeight: "24px",
  color: "#a3a3a3",
};

// ── Notes ──

const italicNote = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#6b6b6b",
  textAlign: "center" as const,
  margin: "0",
  fontStyle: "italic" as const,
};

