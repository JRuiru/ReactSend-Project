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
import { SecondaryButton } from "../../components/SecondaryButton";
import { CompleteYourSet } from "../../components/CompleteYourSet";
import { hiFirstName } from "../../components/klaviyo";
import { APP_STORE_URL, GOOGLE_PLAY_URL, PAGES, image, tagged } from "../../components/links";

const IMAGES = {
  hero: image("lifestyle-celebration-toast"),
  appDownload: image("app-couch-download"),
  appGoals: image("app-goals-achieved"),
  appFamily: image("app-family-sharing"),
};

export default function PostPurchaseThankYou() {
  return (
    <EmailLayout marketing preview="Thanks for your order. Here's what happens next." title="Thank You">

      {/* ── Hero ── */}
      <Section style={heroSection}>
        <Img src={IMAGES.hero} width="480" height="480" alt="Friends raising a toast together" style={img} />
      </Section>

      {/* ── Greeting ── */}
      <Text style={heroTagline}>Order confirmed</Text>
      <Text style={heading}>Thanks for Your Order</Text>
      <Text style={paragraph}>
        {hiFirstName()} we&rsquo;ve got your order and we&rsquo;re getting it ready.
        Here&rsquo;s what happens while you wait.
      </Text>

      <Hr style={divider} />

      {/* ── What Happens Next: checklist ── */}
      <Text style={sectionLabel}>WHAT HAPPENS NEXT</Text>
      <Section style={checklistCard}>
        <Section style={checklistItem}>
          <Row>
            <Column style={checkNumCol}>
              <Text style={checkNum}>1</Text>
            </Column>
            <Column>
              <Text style={checkTitle}>Processing</Text>
              <Text style={checkDesc}>We&rsquo;re packing your order. This usually takes 1 to 2 business days.</Text>
            </Column>
          </Row>
        </Section>
        <Section style={checklistItem}>
          <Row>
            <Column style={checkNumCol}>
              <Text style={checkNum}>2</Text>
            </Column>
            <Column>
              <Text style={checkTitle}>Shipped</Text>
              <Text style={checkDesc}>You&rsquo;ll get an email with tracking details.</Text>
            </Column>
          </Row>
        </Section>
        <Section style={checklistItem}>
          <Row>
            <Column style={checkNumCol}>
              <Text style={checkNum}>3</Text>
            </Column>
            <Column>
              <Text style={checkTitle}>Delivered</Text>
              <Text style={checkDesc}>
                Your devices arrive at your door. Delivery times are on our{" "}
                <Link href={PAGES.shipping} style={inlineLink}>shipping page</Link>.
              </Text>
            </Column>
          </Row>
        </Section>
        <Section style={{ marginBottom: "0" }}>
          <Row>
            <Column style={checkNumCol}>
              <Text style={checkNum}>4</Text>
            </Column>
            <Column>
              <Text style={checkTitle}>Set Up</Text>
              <Text style={checkDesc}>Open the app, pair your devices and you&rsquo;re away.</Text>
            </Column>
          </Row>
        </Section>
      </Section>

      <Hr style={divider} />

      {/* ── Download the App ── */}
      <Text style={sectionLabel}>GET READY</Text>
      <Text style={sectionHeading}>Get the App Now</Text>

      <Section style={deviceCard}>
        <Img src={IMAGES.appDownload} width="480" height="270" alt="Downloading the SeeMyHealth app on the sofa" style={img} />
        <Section style={deviceBody}>
          <Text style={{ ...paragraph, margin: "0 0 16px 0" }}>
            Get a head start: put the SeeMyHealth app on your phone so it&rsquo;s ready when your devices arrive.
          </Text>
          <Text style={storeLine}>
            <Link href={APP_STORE_URL} style={inlineLink}>App Store</Link>
            {"  ·  "}
            <Link href={GOOGLE_PLAY_URL} style={inlineLink}>Google Play</Link>
          </Text>
        </Section>
      </Section>

      <Hr style={divider} />

      {/* ── What's waiting in the app: 2-up grid ── */}
      <Text style={sectionLabel}>INSIDE THE APP</Text>
      <Text style={sectionHeading}>What&rsquo;s Waiting for You</Text>

      <Section style={{ marginTop: "16px" }}>
        <Row>
          <Column style={featureCol}>
            <Img src={IMAGES.appGoals} width="220" height="275" alt="Goals achieved in the SeeMyHealth app" style={img} />
            <Text style={featureTitle}>Goals</Text>
            <Text style={featureDesc}>Set targets and watch your days fill up, with insights personalised to you.</Text>
          </Column>
          <Column style={featureColSpacer} />
          <Column style={featureCol}>
            <Img src={IMAGES.appFamily} width="220" height="165" alt="Family sharing in the SeeMyHealth app" style={img} />
            <Text style={featureTitle}>Family</Text>
            <Text style={featureDesc}>Share what you choose with family, and see what they share with you.</Text>
          </Column>
        </Row>
      </Section>

      <Hr style={divider} />

      {/* ── Policies ── */}
      <Section style={guaranteeRow}>
        <Row>
          <Column style={guaranteeCol}>
            <Text style={guaranteeIcon}>&#10003;</Text>
            <Text style={guaranteeTitle}>
              <Link href={PAGES.shipping} style={inlineLink}>30-Day Returns</Link>
            </Text>
          </Column>
          <Column style={guaranteeCol}>
            <Text style={guaranteeIcon}>&#10003;</Text>
            <Text style={guaranteeTitle}>
              <Link href={PAGES.warranty} style={inlineLink}>1-Year Limited Warranty</Link>
            </Text>
          </Column>
          <Column style={guaranteeCol}>
            <Text style={guaranteeIcon}>&#10003;</Text>
            <Text style={guaranteeTitle}>
              <Link href={PAGES.support} style={inlineLink}>Help When You Need It</Link>
            </Text>
          </Column>
        </Row>
      </Section>

      {/* ── Support CTA ── */}
      <Section style={ctaCenter}>
        <SecondaryButton href={tagged(PAGES.setup, "klaviyo", "post-purchase-1")}>
          Setup Guides
        </SecondaryButton>
      </Section>

      <Text style={footerNote}>
        We&rsquo;ll send you a few setup tips once your order arrives.
      </Text>

      <CompleteYourSet
        source="klaviyo"
        heading="While You Wait"
        line="Each device sees a different part of your day, and the app puts them side by side."
      />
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

const inlineLink = {
  color: "#d4d4d4",
  textDecoration: "underline",
};

const storeLine = {
  fontSize: "14px",
  color: "#8a8a8a",
  margin: "0",
};

// ── Styles ──

const heroSection = { position: "relative" as const, borderRadius: "12px", overflow: "hidden" as const, marginBottom: "32px" };

const heroTagline = { fontSize: "11px", fontWeight: "600" as const, color: "#22c55e", letterSpacing: "3px", textTransform: "uppercase" as const, margin: "0 0 4px 0" };

const heading = { fontSize: "26px", fontWeight: "700" as const, color: "#f5f5f5", margin: "0 0 12px 0" };
const paragraph = { fontSize: "16px", lineHeight: "26px", color: "#a3a3a3", margin: "0 0 8px 0" };
const sectionLabel = { fontSize: "11px", fontWeight: "600" as const, color: "#5e5e5e", letterSpacing: "3px", textTransform: "uppercase" as const, margin: "0 0 8px 0" };
const sectionHeading = { fontSize: "22px", fontWeight: "700" as const, color: "#f5f5f5", margin: "0 0 8px 0", letterSpacing: "-0.3px" };
const divider = { borderColor: "#1a1a1a", margin: "36px 0" };
const ctaCenter = { textAlign: "center" as const, margin: "28px 0 0 0" };

const checklistCard = { backgroundColor: "#141414", borderRadius: "12px", padding: "24px", border: "1px solid #1a1a1a", marginTop: "16px" };
const checklistItem = { marginBottom: "16px" };
const checkNumCol = { width: "32px", verticalAlign: "top" as const };
const checkNum = { fontSize: "16px", fontWeight: "700" as const, color: "#22c55e", margin: "0", lineHeight: "1" };
const checkTitle = { fontSize: "15px", fontWeight: "600" as const, color: "#f5f5f5", margin: "0 0 2px 0" };
const checkDesc = { fontSize: "13px", color: "#6b6b6b", lineHeight: "20px", margin: "0" };

const deviceCard = { borderRadius: "12px", overflow: "hidden" as const, marginBottom: "16px", border: "1px solid #1a1a1a", backgroundColor: "#141414" };

const deviceBody = { padding: "20px 24px 24px" };

const featureCol = { width: "48%", verticalAlign: "top" as const };
const featureColSpacer = { width: "4%" };
const featureTitle = { fontSize: "14px", fontWeight: "600" as const, color: "#f5f5f5", margin: "0 0 4px 0" };
const featureDesc = { fontSize: "13px", lineHeight: "20px", color: "#6b6b6b", margin: "0" };

const guaranteeRow = { backgroundColor: "#141414", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "24px 16px" };
const guaranteeCol = { width: "33.33%", textAlign: "center" as const, verticalAlign: "top" as const };
const guaranteeIcon = { margin: "0 0 4px 0", fontSize: "16px", color: "#22c55e", fontWeight: "700" as const, textAlign: "center" as const };
const guaranteeTitle = { margin: "0 0 2px 0", fontSize: "13px", fontWeight: "600" as const, color: "#f5f5f5", textAlign: "center" as const };
const footerNote = { fontSize: "13px", color: "#525252", textAlign: "center" as const, margin: "16px 0 0 0", lineHeight: "20px" };
