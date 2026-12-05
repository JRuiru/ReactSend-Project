import {
  Text,
  Section,
  Img,
  Row,
  Column,
  Hr,
  Link,
} from "@react-email/components";
import * as React from "react";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";
import { SecondaryButton } from "../../components/SecondaryButton";

import { firstName } from "../../components/klaviyo";
import { PAGES, SITE, image, tagged } from "../../components/links";

const IMAGES = {
  hero: image("lifestyle-celebration-toast"),
  challenges: image("app-community-challenges"),
  journal: image("app-mood-journal"),
};

export default function WinbackMissYou() {
  return (
    <EmailLayout marketing preview="It's been a while. Here's what's new at SeeMyHealth.">

      {/* ── Hero Image ── */}
      <Section style={heroSection}>
        <Img
          src={IMAGES.hero}
          width="480"
          height="480"
          alt="Friends raising a toast together"
          style={heroImage}
        />
        <Section style={heroOverlay} className="force-white">
          <Text style={heroTagline}>WE MISS YOU</Text>
          <Text style={heroTitle}>Come On Back</Text>
        </Section>
      </Section>

      {/* ── Greeting ── */}
      <Section style={greetingSection}>
        <Text style={heading}>
          It's Been a While
        </Text>
        <Text style={paragraph}>
          Hi {firstName()}, a lot has happened since you last checked in: new
          devices, new things in the app and people to take on a challenge
          with. Here's the short version.
        </Text>
      </Section>

      <Hr style={divider} />

      {/* ── What's New ── */}
      <Section style={card}>
        <Section style={cardHeader}>
          <Text style={sectionLabel}>WHAT'S NEW</Text>
        </Section>
        <Hr style={cardDivider} />
        <Section style={cardBody}>
          <Section style={bulletRow}>
            <Row>
              <Column style={bulletCol}>
                <Text style={bullet}>&#8226;</Text>
              </Column>
              <Column>
                <Text style={bulletText}>
                  <strong style={{ color: "#f5f5f5" }}>In the App:</strong> community
                  challenges, groups, and a journal for your mood and your day.
                </Text>
              </Column>
            </Row>
          </Section>

          <Section style={bulletRow}>
            <Row>
              <Column style={bulletCol}>
                <Text style={bullet}>&#8226;</Text>
              </Column>
              <Column>
                <Text style={bulletText}>
                  <Link href={tagged(`${SITE}/products/scale-pro`, "klaviyo", "winback-1")} style={bulletLink}>The Scale Pro</Link>:
                  32 body metrics through 8 electrodes, with fat and muscle for
                  each arm, each leg and your trunk.
                </Text>
              </Column>
            </Row>
          </Section>

          <Section style={bulletRowLast}>
            <Row>
              <Column style={bulletCol}>
                <Text style={bullet}>&#8226;</Text>
              </Column>
              <Column>
                <Text style={bulletText}>
                  <Link href={tagged(`${SITE}/products/hema-one`, "klaviyo", "winback-1")} style={bulletLink}>Hema One</Link>:
                  cholesterol, glucose, haemoglobin and uric acid from a
                  fingertip drop, at home.
                </Text>
              </Column>
            </Row>
          </Section>
        </Section>
      </Section>

      <Hr style={divider} />

      {/* ── 2-Up Feature Grid ── */}
      <Section style={{ marginTop: "0" }}>
        <Row>
          <Column style={featureCol}>
            <Img src={IMAGES.challenges} width="220" height="165" alt="A community challenge in the SeeMyHealth app" style={featureImage} />
            <Text style={featureTitle}>Challenges</Text>
            <Text style={featureDesc}>
              Take on a challenge with friends and the community, and keep
              each other going.
            </Text>
          </Column>
          <Column style={featureColSpacer} />
          <Column style={featureCol}>
            <Img src={IMAGES.journal} width="220" height="165" alt="The mood journal in the SeeMyHealth app" style={featureImage} />
            <Text style={featureTitle}>Journal</Text>
            <Text style={featureDesc}>
              Daily check-ins, your mood and voice notes, with your patterns
              over time.
            </Text>
          </Column>
        </Row>
      </Section>

      <Hr style={divider} />

      {/* ── Double CTA ── */}
      <Section style={ctaCenter}>
        <PrimaryButton href={tagged(PAGES.shop, "klaviyo", "winback-1")}>
          Visit the Shop
        </PrimaryButton>
      </Section>

      <Section style={ctaCenterSecondary}>
        <SecondaryButton href={tagged(PAGES.app, "klaviyo", "winback-1")}>
          About the App
        </SecondaryButton>
      </Section>

    </EmailLayout>
  );
}

// ── Styles ──

const heroSection = {
  position: "relative" as const,
  borderRadius: "12px",
  overflow: "hidden" as const,
  marginBottom: "32px",
};

const heroImage = {
  width: "100%",
  height: "auto",
  display: "block" as const,
  borderRadius: "12px",
  backgroundColor: "#141414",
};

const bulletLink = {
  color: "#f5f5f5",
  fontWeight: "700" as const,
  textDecoration: "underline",
};

const heroOverlay = {
  position: "absolute" as const,
  bottom: "0",
  left: "0",
  right: "0",
  padding: "40px 24px 24px",
  background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)",
};

const heroTagline = {
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#b3b3b3",
  letterSpacing: "3px",
  textTransform: "uppercase" as const,
  margin: "0 0 4px 0",
};

const heroTitle = {
  fontSize: "32px",
  fontWeight: "700" as const,
  color: "#ffffff",
  margin: "0",
  letterSpacing: "-0.5px",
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
  margin: "0",
};

const ctaCenterSecondary = {
  textAlign: "center" as const,
  margin: "12px 0 0 0",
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

const bulletRow = {
  marginBottom: "16px",
};

const bulletRowLast = {
  marginBottom: "0",
};

const bulletCol = {
  width: "24px",
  verticalAlign: "top" as const,
};

const bullet = {
  fontSize: "18px",
  fontWeight: "700" as const,
  color: "#3B82F6",
  margin: "0",
};

const bulletText = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#8a8a8a",
  margin: "0",
};

// ── Feature grid ──

const featureCol = {
  width: "48%",
  verticalAlign: "top" as const,
};

const featureColSpacer = {
  width: "4%",
};

const featureImage = {
  width: "100%",
  height: "auto",
  display: "block" as const,
  borderRadius: "10px",
  backgroundColor: "#141414",
  marginBottom: "12px",
};

const featureTitle = {
  fontSize: "14px",
  fontWeight: "600" as const,
  color: "#f5f5f5",
  margin: "0 0 4px 0",
};

const featureDesc = {
  fontSize: "13px",
  lineHeight: "20px",
  color: "#6b6b6b",
  margin: "0",
};

// ── Stats ──




