import {
  Text,
  Section,
  Img,
  Hr,
} from "@react-email/components";
import * as React from "react";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";
import { CompleteYourSet } from "../../components/CompleteYourSet";
import { PAGES, image, tagged } from "../../components/links";

const IMAGES = {
  hero: image("ring-activity-fitness"),
};

export default function CrossSellEcosystem() {
  return (
    <EmailLayout marketing preview="Each SeeMyHealth device sees a different part of your day. Together they say more.">

      {/* ── Hero Image ── */}
      <Section style={heroSection}>
        <Img
          src={IMAGES.hero}
          width="480"
          height="480"
          alt="Ring One counting movement during a workout"
          style={img}
        />
      </Section>

      {/* ── Heading ── */}
      <Section style={greetingSection}>
        <Text style={heroTagline}>The ecosystem</Text>
        <Text style={heading}>One Device Is Good. Two Say More.</Text>
        <Text style={paragraph}>
          Each SeeMyHealth device sees a different part of your day. Put two side by
          side in the app and patterns start to show that one alone can't.
        </Text>
      </Section>

      <Hr style={divider} />

      {/* ── What You Unlock ── */}
      <Section style={card}>
        <Section style={cardHeader}>
          <Text style={sectionLabel}>WHAT YOU CAN SEE</Text>
        </Section>
        <Hr style={cardDivider} />
        <Section style={cardBody}>
          <Section style={connectionRow}>
            <Text style={connectionTitle}>Ring One + The Scale</Text>
            <Text style={connectionDesc}>
              Your nights next to your weigh-ins, so you can see how sleep and body
              composition move over the weeks.
            </Text>
          </Section>

          <Hr style={connectionDivider} />

          <Section style={connectionRow}>
            <Text style={connectionTitle}>Ring One + Hydra One</Text>
            <Text style={connectionDesc}>
              What you drink next to your sleep and recovery, day by day.
            </Text>
          </Section>

          <Hr style={connectionDivider} />

          <Section style={connectionRow}>
            <Text style={connectionTitle}>The Scale + Hydra One</Text>
            <Text style={connectionDesc}>
              Your water through the day next to your body water reading on the
              scale.
            </Text>
          </Section>

          <Hr style={connectionDivider} />

          <Section style={connectionRow}>
            <Text style={connectionTitle}>BP Monitor + Ring One</Text>
            <Text style={connectionDesc}>
              Your morning and evening readings next to your sleep and stress
              trends, all in one history.
            </Text>
          </Section>
        </Section>
      </Section>

      <Section style={ctaCenter}>
        <PrimaryButton href={tagged(PAGES.shop, "klaviyo", "cross-sell-2")}>
          Build Your Set
        </PrimaryButton>
      </Section>

      <CompleteYourSet source="klaviyo" />

    </EmailLayout>
  );
}

const img = {
  width: "100%",
  height: "auto",
  display: "block" as const,
  borderRadius: "12px",
  backgroundColor: "#141414",
};

// ── Styles ──

const heroSection = {
  position: "relative" as const,
  borderRadius: "12px",
  overflow: "hidden" as const,
  marginBottom: "32px",
};

const heroTagline = {
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#b3b3b3",
  letterSpacing: "3px",
  textTransform: "uppercase" as const,
  margin: "0 0 4px 0",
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
  margin: "0",
};

const divider = {
  borderColor: "#1a1a1a",
  margin: "36px 0",
};

const ctaCenter = {
  textAlign: "center" as const,
  margin: "28px 0 0 0",
};

// ── Card ──

const card = {
  backgroundColor: "#141414",
  border: "1px solid #1a1a1a",
  borderRadius: "12px",
  overflow: "hidden" as const,
};

const cardHeader = {
  padding: "20px 24px 16px",
};

const cardDivider = {
  borderColor: "#1a1a1a",
  margin: "0",
};

const cardBody = {
  padding: "20px 24px",
};

const connectionRow = {
  marginBottom: "0",
};

const connectionDivider = {
  borderColor: "#171717",
  margin: "16px 0",
};

const connectionTitle = {
  fontSize: "15px",
  fontWeight: "600" as const,
  color: "#f5f5f5",
  margin: "0 0 4px 0",
};

const connectionDesc = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#8a8a8a",
  margin: "0",
};
