import {
  Text,
  Section,
  Img,
  Row,
  Column,
  Hr,
} from "@react-email/components";
import * as React from "react";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";
import { SecondaryButton } from "../../components/SecondaryButton";
import { PAGES, image, tagged } from "../../components/links";

const IMAGES = {
  hero: image("ring-one-sunset-meditation"),
  ring: image("ring-sleeping"),
  scale: image("scale-stepon-body-comp"),
  hydra: image("bottle-smart-reminder"),
  community: image("app-community-challenges"),
  moodJournal: image("app-mood-journal"),
};

export default function PostPurchaseSetupTips() {
  return (
    <EmailLayout marketing preview="A few small habits that help your SeeMyHealth devices settle in." title="Setup Tips">

      {/* ── Hero ── */}
      <Section style={heroSection}>
        <Img src={IMAGES.hero} width="480" height="480" alt="Wearing Ring One while meditating at sunset" style={img} />
      </Section>

      {/* ── Greeting ── */}
      <Text style={heroTagline}>Getting started</Text>
      <Text style={heading}>
        A Few Tips for Your First Week
      </Text>
      <Text style={paragraph}>
        Your devices work straight out of the box. These small habits help your trends build sooner.
      </Text>

      <Hr style={divider} />

      {/* ── Tip 1: Ring + Sleep ── */}
      <Section style={deviceCard}>
        <Img src={IMAGES.ring} width="480" height="480" alt="Sleeping while wearing Ring One" style={img} />
        <Section style={deviceBody}>
          <Text style={tipLabel}>TIP 01</Text>
          <Text style={tipTitle}>Wear It to Bed</Text>
          <Text style={tipText}>
            If you have Ring One, wear it every night for a week or so before reading too much into your sleep. Trends need a few nights to take shape.
          </Text>
        </Section>
      </Section>

      {/* ── Tip 2: Scale consistency ── */}
      <Section style={deviceCard}>
        <Img src={IMAGES.scale} width="480" height="717" alt="Stepping on The Scale" style={img} />
        <Section style={deviceBody}>
          <Text style={tipLabel}>TIP 02</Text>
          <Text style={tipTitle}>Same Time, Every Day</Text>
          <Text style={tipText}>
            Step on the scale at the same time each morning, ideally after waking and before you eat or drink. Weighing in under the same conditions makes your trends easier to read.
          </Text>
        </Section>
      </Section>

      {/* ── Tip 3: Hydration goals ── */}
      <Section style={deviceCard}>
        <Img src={IMAGES.hydra} width="480" height="270" alt="Hydra One glowing with a reminder" style={img} />
        <Section style={deviceBody}>
          <Text style={tipLabel}>TIP 03</Text>
          <Text style={tipTitle}>Set a Water Goal</Text>
          <Text style={tipText}>
            Set your daily water goal in the app. Hydra One glows softly and your phone gives you a nudge when it&rsquo;s been a while.
          </Text>
        </Section>
      </Section>

      <Hr style={divider} />

      {/* ── App features: 2-up grid ── */}
      <Text style={sectionLabel}>IN THE APP</Text>
      <Text style={sectionHeading}>More to Explore</Text>

      <Section style={{ marginTop: "16px" }}>
        <Row>
          <Column style={featureCol}>
            <Img src={IMAGES.community} width="220" height="165" alt="Community challenges in the SeeMyHealth app" style={img} />
            <Text style={featureTitle}>Challenges</Text>
            <Text style={featureDesc}>Take on a challenge with friends and keep each other going.</Text>
          </Column>
          <Column style={featureColSpacer} />
          <Column style={featureCol}>
            <Img src={IMAGES.moodJournal} width="220" height="165" alt="The mood journal in the SeeMyHealth app" style={img} />
            <Text style={featureTitle}>Journal</Text>
            <Text style={featureDesc}>Log your mood, energy and notes on the day.</Text>
          </Column>
        </Row>
      </Section>

      <Hr style={divider} />

      {/* ── Checklist: Quick wins ── */}
      <Section style={checklistCard}>
        <Text style={checklistHeading}>Quick Wins for Your First Week</Text>
        <Section style={checklistItem}>
          <Row>
            <Column style={checkNumCol}><Text style={checkIcon}>&#9633;</Text></Column>
            <Column><Text style={checkText}>Turn on notifications so your reminders reach you</Text></Column>
          </Row>
        </Section>
        <Section style={checklistItem}>
          <Row>
            <Column style={checkNumCol}><Text style={checkIcon}>&#9633;</Text></Column>
            <Column><Text style={checkText}>Set your first goal in the app</Text></Column>
          </Row>
        </Section>
        <Section style={checklistItem}>
          <Row>
            <Column style={checkNumCol}><Text style={checkIcon}>&#9633;</Text></Column>
            <Column><Text style={checkText}>Look back at your week at the weekend</Text></Column>
          </Row>
        </Section>
        <Section style={{ marginBottom: "0" }}>
          <Row>
            <Column style={checkNumCol}><Text style={checkIcon}>&#9633;</Text></Column>
            <Column><Text style={checkText}>Invite a friend or family member to join you</Text></Column>
          </Row>
        </Section>
      </Section>

      {/* ── CTA ── */}
      <Section style={ctaCenter}>
        <PrimaryButton href={tagged(PAGES.setup, "klaviyo", "post-purchase-2")}>
          Setup Guides
        </PrimaryButton>
      </Section>

      <Section style={{ height: "8px" }} />

      <Section style={{ textAlign: "center" as const }}>
        <SecondaryButton href={PAGES.support}>
          Need a Hand? Visit Support
        </SecondaryButton>
      </Section>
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

const heroSection = { position: "relative" as const, borderRadius: "12px", overflow: "hidden" as const, marginBottom: "32px" };

const heroTagline = { fontSize: "11px", fontWeight: "600" as const, color: "#F97316", letterSpacing: "3px", textTransform: "uppercase" as const, margin: "0 0 4px 0" };

const heading = { fontSize: "26px", fontWeight: "700" as const, color: "#f5f5f5", margin: "0 0 12px 0" };
const paragraph = { fontSize: "16px", lineHeight: "26px", color: "#a3a3a3", margin: "0 0 8px 0" };
const sectionLabel = { fontSize: "11px", fontWeight: "600" as const, color: "#5e5e5e", letterSpacing: "3px", textTransform: "uppercase" as const, margin: "0 0 8px 0" };
const sectionHeading = { fontSize: "22px", fontWeight: "700" as const, color: "#f5f5f5", margin: "0 0 8px 0", letterSpacing: "-0.3px" };
const divider = { borderColor: "#1a1a1a", margin: "36px 0" };
const ctaCenter = { textAlign: "center" as const, margin: "28px 0 0 0" };

const deviceCard = { borderRadius: "12px", overflow: "hidden" as const, marginBottom: "16px", border: "1px solid #1a1a1a", backgroundColor: "#141414" };

const deviceBody = { padding: "20px 24px 24px" };
const tipLabel = { fontSize: "10px", fontWeight: "700" as const, color: "#F97316", letterSpacing: "2px", margin: "0 0 4px 0" };
const tipTitle = { fontSize: "18px", fontWeight: "700" as const, color: "#f5f5f5", margin: "0 0 8px 0" };
const tipText = { fontSize: "14px", lineHeight: "22px", color: "#8a8a8a", margin: "0" };

const featureCol = { width: "48%", verticalAlign: "top" as const };
const featureColSpacer = { width: "4%" };
const featureTitle = { fontSize: "14px", fontWeight: "600" as const, color: "#f5f5f5", margin: "0 0 4px 0" };
const featureDesc = { fontSize: "13px", lineHeight: "20px", color: "#6b6b6b", margin: "0" };

const checklistCard = { backgroundColor: "#141414", borderRadius: "12px", padding: "24px", border: "1px solid #1a1a1a", marginTop: "16px" };
const checklistHeading = { fontSize: "18px", fontWeight: "700" as const, color: "#f5f5f5", margin: "0 0 20px 0" };
const checklistItem = { marginBottom: "12px" };
const checkNumCol = { width: "28px", verticalAlign: "top" as const };
const checkIcon = { fontSize: "16px", color: "#333333", margin: "0" };
const checkText = { fontSize: "14px", color: "#a3a3a3", lineHeight: "22px", margin: "0" };
