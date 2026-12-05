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
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "../../components/links";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";

const CDN = "https://imagedelivery.net/NnC2JvU8j4bgBbmedVhjJg";
const BASE_URL = "https://seemyhealth.ai";


/**
 * Emits raw, unescaped text (used for Handlebars block helpers). react-email
 * HTML-escapes quotes in normal JSX text, which breaks SendGrid's `equals`
 * helper, so the conditional tags must be injected raw.
 */
const Raw = ({ html }: { html: string }) => (
  <span dangerouslySetInnerHTML={{ __html: html }} />
);

/**
 * Expert welcome email (internal name: provider welcome).
 *
 * Role-aware: the value-props section switches on the {{profession}} field
 * using SendGrid's Handlebars `equals` helper. The backend maps profession to
 * one of these exact friendly labels:
 *   "Nutritionist" | "Physiotherapist" | "Fitness Instructor" |
 *   "General Practitioner" | "Therapist"
 *
 * Fields received: {{display_name}}, {{profession}}, {{action_url}}.
 * Auto-filled by the catalog: {{action_text}}, {{app_name}}, {{year}},
 *   {{support_email}}.
 */
export default function ProviderWelcomeEmail() {
  return (
    <EmailLayout preview="Welcome to SeeMyHealth for Experts. Your account is ready.">

      {/* ── Hero ── */}
      <Section style={heroSection}>
        <Img
          src={`${CDN}/app-video-consultation/public`}
          width="560"
          height="370"
          alt="A video session in the SeeMyHealth app"
          style={heroImage}
        />
        <Section style={heroOverlay} className="force-white">
          <Text style={heroLabel}>WELCOME TO</Text>
          <Text style={heroTitle}>SeeMyHealth for Experts</Text>
        </Section>
      </Section>

      {/* ── Badge ── */}
      <Section style={badgeWrapper}>
        <Section style={badge}>
          <Text style={badgeText}>{"{{profession}}"}</Text>
        </Section>
      </Section>

      {/* ── Greeting ── */}
      <Text style={heading}>
        {"Welcome Aboard{{#if display_name}}, {{display_name}}{{/if}}"}
      </Text>

      <Text style={paragraph}>
        Your expert account is live. SeeMyHealth brings you your clients and the
        readings they choose to share from their devices, so you can see what
        happens between visits.
      </Text>

      <Hr style={divider} />

      {/* ══════════════════════════════════════════════════════════
          Role-specific value props
          ══════════════════════════════════════════════════════════ */}
      <Text style={sectionLabel}>WHAT YOU CAN DO</Text>

      {/* ── Nutritionist ── */}
      <Raw html={'{{#equals profession "Nutritionist"}}'} />
      <Section style={valueCard}>
        <Text style={valueTitle}>See the Full Nutrition Picture</Text>
        <Text style={valueDesc}>
          Review the meals, macros and hydration clients log between
          appointments.
        </Text>
      </Section>
      <Section style={valueCard}>
        <Text style={valueTitle}>Follow Body Composition</Text>
        <Text style={valueDesc}>
          Weight, body fat and muscle mass from The Scale arrive in the client's
          history, so you can see how a plan is going.
        </Text>
      </Section>
      <Section style={valueCard}>
        <Text style={valueTitle}>Share Plans</Text>
        <Text style={valueDesc}>
          Send meal guidance and hydration goals straight to the client's app and
          see how they get on between sessions.
        </Text>
      </Section>
      <Raw html="{{/equals}}" />

      {/* ── Physiotherapist ── */}
      <Raw html={'{{#equals profession "Physiotherapist"}}'} />
      <Section style={valueCard}>
        <Text style={valueTitle}>Follow Recovery Between Sessions</Text>
        <Text style={valueDesc}>
          Activity, sleep and HRV give you a picture of a client's week after
          they leave the centre.
        </Text>
      </Section>
      <Section style={valueCard}>
        <Text style={valueTitle}>Follow Home Programmes</Text>
        <Text style={valueDesc}>
          See whether movement and activity targets are being met, and adjust the
          plan with what you see.
        </Text>
      </Section>
      <Section style={valueCard}>
        <Text style={valueTitle}>Notice Changes</Text>
        <Text style={valueDesc}>
          Spot a drop in activity or a change in resting heart rate between
          appointments.
        </Text>
      </Section>
      <Raw html="{{/equals}}" />

      {/* ── Fitness instructor ── */}
      <Raw html={'{{#equals profession "Fitness Instructor"}}'} />
      <Section style={valueCard}>
        <Text style={valueTitle}>Coach with Training Data</Text>
        <Text style={valueDesc}>
          Heart rate, workouts and recovery from Ring One help you tune intensity
          to each client.
        </Text>
      </Section>
      <Section style={valueCard}>
        <Text style={valueTitle}>Keep Clients Accountable</Text>
        <Text style={valueDesc}>
          Set goals and challenges, then follow streaks and activity between
          sessions.
        </Text>
      </Section>
      <Section style={valueCard}>
        <Text style={valueTitle}>Show Progress</Text>
        <Text style={valueDesc}>
          Body composition and performance trends show clients how their work is
          going.
        </Text>
      </Section>
      <Raw html="{{/equals}}" />

      {/* ── General practitioner ── */}
      <Raw html={'{{#equals profession "General Practitioner"}}'} />
      <Section style={valueCard}>
        <Text style={valueTitle}>See Shared Readings</Text>
        <Text style={valueDesc}>
          Blood pressure, SpO2, HRV and weight from your clients' devices, in
          one place.
        </Text>
      </Section>
      <Section style={valueCard}>
        <Text style={valueTitle}>Review Health Reports</Text>
        <Text style={valueDesc}>
          Client trends are summarised into reports you can read before each
          visit.
        </Text>
      </Section>
      <Section style={valueCard}>
        <Text style={valueTitle}>Follow Along Between Visits</Text>
        <Text style={valueDesc}>
          Readings clients share arrive as they take them, so you see more than
          one appointment's worth.
        </Text>
      </Section>
      <Raw html="{{/equals}}" />

      {/* ── Therapist / mental health ── */}
      <Raw html={'{{#equals profession "Therapist"}}'} />
      <Section style={valueCard}>
        <Text style={valueTitle}>Follow Mood Between Sessions</Text>
        <Text style={valueDesc}>
          Daily mood check-ins and journaling trends give you context on how a
          client has really been since you last spoke.
        </Text>
      </Section>
      <Section style={valueCard}>
        <Text style={valueTitle}>See Sleep Beside Mood</Text>
        <Text style={valueDesc}>
          Sleep, HRV and resting heart rate sit beside mood check-ins, so you
          can see the whole week.
        </Text>
      </Section>
      <Section style={valueCard}>
        <Text style={valueTitle}>Support Care at Home</Text>
        <Text style={valueDesc}>
          Share check-in prompts and track engagement, so the work continues
          gently between appointments.
        </Text>
      </Section>
      <Raw html="{{/equals}}" />

      <Hr style={divider} />

      {/* ══════════════════════════════════════════════════════════
          Setup steps (shared)
          ══════════════════════════════════════════════════════════ */}
      <Text style={sectionLabel}>GET SET UP IN 3 STEPS</Text>

      <Section style={stepCard}>
        <Row>
          <Column style={stepNumberCol}>
            <Text style={stepNumber}>1</Text>
          </Column>
          <Column>
            <Text style={stepTitle}>Complete Your Profile</Text>
            <Text style={stepDesc}>
              Add your credentials, specialisms and a short bio so clients
              know who they are working with.
            </Text>
          </Column>
        </Row>
      </Section>

      <Section style={stepCard}>
        <Row>
          <Column style={stepNumberCol}>
            <Text style={stepNumber}>2</Text>
          </Column>
          <Column>
            <Text style={stepTitle}>Set Your Services and Availability</Text>
            <Text style={stepDesc}>
              List what you offer, set your rates, and open the times you are
              available for bookings.
            </Text>
          </Column>
        </Row>
      </Section>

      <Section style={stepCard}>
        <Row>
          <Column style={stepNumberCol}>
            <Text style={stepNumber}>3</Text>
          </Column>
          <Column>
            <Text style={stepTitle}>Start Seeing Clients</Text>
            <Text style={stepDesc}>
              Accept bookings, review shared health data and get paid, all from
              your expert dashboard.
            </Text>
          </Column>
        </Row>
      </Section>

      {/* ── CTA ── */}
      <Section style={ctaCenter}>
        <PrimaryButton href="{{action_url}}">{"{{action_text}}"}</PrimaryButton>
      </Section>

      <Hr style={divider} />

      {/* ── The app ── */}
      <Text style={sectionLabel}>TAKE IT WITH YOU</Text>
      <Section style={appCard}>
        <Text style={appTitle}>Take SeeMyHealth with You</Text>
        <Text style={appDesc}>
          Review bookings, check client data and reply between sessions with the
          SeeMyHealth app for iPhone and Android.
        </Text>
        <Section style={{ textAlign: "center" as const, marginTop: "16px" }}>
          <Row>
            <Column align="center" style={storeCol}>
              <Button href={APP_STORE_URL} style={storeButton}>App Store</Button>
            </Column>
            <Column align="center" style={storeCol}>
              <Button href={GOOGLE_PLAY_URL} style={storeButton}>Google Play</Button>
            </Column>
          </Row>
        </Section>
      </Section>

      <Hr style={divider} />

      {/* ── Collaboration / affiliate (extended care) ── */}
      <Text style={sectionLabel}>EXTEND YOUR CARE</Text>
      <Section style={partnerCard}>
        <Text style={partnerTitle}>Care That Continues After the Appointment</Text>
        <Text style={partnerDesc}>
          When you recommend a SeeMyHealth device, clients can keep tracking at
          home between appointments, and share what they record with you.
        </Text>
      </Section>

      <Hr style={divider} />

      {/* ── Device advertising ── */}
      <Text style={ecosystemHeading}>Devices Worth Recommending</Text>
      <Text style={ecosystemSubtext}>
        The devices your clients can take home.
      </Text>
      <Section style={ecosystemStrip}>
        <Row>
          <Column style={deviceCol}>
            <Section style={deviceCard}>
              <Img src={`${CDN}/ring-gold-hands-portrait/public`} width="160" height="200" alt="Ring One in Aurora Gold, held in two hands" style={deviceImage} />
              <Text style={deviceBadgeOrange}>WEARABLE</Text>
              <Text style={deviceName}>Ring One</Text>
              <Button href={`${BASE_URL}/products/ring-one`} style={exploreBtnOrange}>Explore</Button>
            </Section>
          </Column>
          <Column style={deviceCol}>
            <Section style={deviceCard}>
              <Img src={`${CDN}/scale-black-nutritionist/public`} width="160" height="200" alt="The Scale on a wooden floor" style={deviceImage} />
              <Text style={deviceBadgeBlue}>BODY COMP</Text>
              <Text style={deviceName}>The Scale</Text>
              <Button href={`${BASE_URL}/products/scale`} style={exploreBtnBlue}>Explore</Button>
            </Section>
          </Column>
          <Column style={deviceCol}>
            <Section style={deviceCard}>
              <Img src={`${CDN}/bp-black-poster/public`} width="160" height="200" alt="The BP Monitor" style={deviceImage} />
              <Text style={deviceBadgeRed}>VITALS</Text>
              <Text style={deviceName}>BP Monitor</Text>
              <Button href={`${BASE_URL}/products/bp-monitor`} style={exploreBtnRed}>Explore</Button>
            </Section>
          </Column>
        </Row>
      </Section>

      <Hr style={divider} />

      {/* ── Support note ── */}
      <Section style={supportCard}>
        <Text style={supportText}>
          Questions about getting started? Reach our team any time at{" "}
          {"{{support_email}}"}. We're here to help you grow.
        </Text>
      </Section>

    </EmailLayout>
  );
}

// ── Styles ──

const heroSection = {
  position: "relative" as const,
  borderRadius: "12px",
  overflow: "hidden" as const,
  marginBottom: "8px",
};

const heroImage = { backgroundColor: "#141414", height: "auto",
  width: "100%",
  display: "block" as const,
  borderRadius: "12px",
};

const heroOverlay = {
  position: "absolute" as const,
  bottom: "0",
  left: "0",
  right: "0",
  padding: "40px 24px 24px",
  background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)",
};

const heroLabel = {
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#b3b3b3",
  letterSpacing: "3px",
  textTransform: "uppercase" as const,
  margin: "0 0 4px 0",
};

const heroTitle = {
  fontSize: "26px",
  fontWeight: "700" as const,
  color: "#ffffff",
  margin: "0",
  letterSpacing: "-0.3px",
};

const heading = {
  fontSize: "24px",
  fontWeight: "700" as const,
  color: "#f5f5f5",
  margin: "0 0 10px 0",
};

const paragraph = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#a3a3a3",
  margin: "0",
};

const divider = {
  borderColor: "#1a1a1a",
  margin: "28px 0",
};

const sectionLabel = {
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#5e5e5e",
  letterSpacing: "3px",
  textTransform: "uppercase" as const,
  margin: "0 0 16px 0",
};

const ctaCenter = {
  textAlign: "center" as const,
  margin: "24px 0 0 0",
};

// ── Badge ──

const badgeWrapper = {
  textAlign: "center" as const,
  paddingTop: "24px",
  paddingBottom: "24px",
};

const badge = {
  backgroundColor: "#0c1a0c",
  border: "1px solid #1a3c1a",
  borderRadius: "50px",
  padding: "8px 20px",
  display: "inline-block" as const,
};

const badgeText = {
  fontSize: "11px",
  fontWeight: "700" as const,
  color: "#22C55E",
  letterSpacing: "2px",
  textTransform: "uppercase" as const,
  margin: "0",
};

// ── Value cards ──

const valueCard = {
  backgroundColor: "#141414",
  borderRadius: "12px",
  padding: "18px 20px",
  border: "1px solid #1a1a1a",
  marginBottom: "8px",
};

const valueTitle = {
  fontSize: "15px",
  fontWeight: "600" as const,
  color: "#f5f5f5",
  margin: "0 0 4px 0",
};

const valueDesc = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#8a8a8a",
  margin: "0",
};

// ── Steps ──

const stepCard = {
  backgroundColor: "#141414",
  borderRadius: "12px",
  padding: "16px 20px",
  border: "1px solid #1a1a1a",
  marginBottom: "8px",
};

const stepNumberCol = {
  width: "36px",
  verticalAlign: "top" as const,
};

const stepNumber = {
  fontSize: "14px",
  fontWeight: "700" as const,
  color: "#22C55E",
  margin: "0",
};

const stepTitle = {
  fontSize: "14px",
  fontWeight: "600" as const,
  color: "#f5f5f5",
  margin: "0 0 4px 0",
};

const stepDesc = {
  fontSize: "13px",
  lineHeight: "20px",
  color: "#a3a3a3",
  margin: "0",
};

// ── Provider app ──

const appCard = {
  backgroundColor: "#141414",
  borderRadius: "12px",
  padding: "24px",
  border: "1px solid #1a1a1a",
  textAlign: "center" as const,
};

const appTitle = {
  fontSize: "16px",
  fontWeight: "700" as const,
  color: "#f5f5f5",
  margin: "0 0 6px 0",
};

const appDesc = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#8a8a8a",
  margin: "0",
};

const storeCol = {
  width: "50%",
  padding: "0 4px",
};

const storeButton = {
  backgroundColor: "transparent",
  color: "#a3a3a3",
  padding: "10px 20px",
  borderRadius: "50px",
  fontSize: "12px",
  fontWeight: "600" as const,
  textDecoration: "none",
  display: "inline-block",
  border: "1px solid #2a2a2a",
  letterSpacing: "0.5px",
};

// ── Partner / affiliate ──

const partnerCard = {
  backgroundColor: "#0c1a0c",
  borderRadius: "12px",
  padding: "24px",
  border: "1px solid #1a3c1a",
};

const partnerTitle = {
  fontSize: "17px",
  fontWeight: "700" as const,
  color: "#f5f5f5",
  margin: "0 0 8px 0",
};

const partnerDesc = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#a3a3a3",
  margin: "0 0 10px 0",
};

const partnerButton = {
  backgroundColor: "#22C55E",
  color: "#0a0a0a",
  padding: "12px 28px",
  borderRadius: "50px",
  fontSize: "13px",
  fontWeight: "700" as const,
  textDecoration: "none",
  display: "inline-block",
  letterSpacing: "0.5px",
  textTransform: "uppercase" as const,
};

// ── Support ──

const supportCard = {
  backgroundColor: "#141414",
  borderRadius: "12px",
  padding: "16px 20px",
  border: "1px solid #1a1a1a",
};

const supportText = {
  fontSize: "13px",
  lineHeight: "20px",
  color: "#6b6b6b",
  margin: "0",
};

// ── Cross-sell ──

const ecosystemHeading = { fontSize: "18px", fontWeight: "700" as const, color: "#f5f5f5", margin: "0 0 6px 0", textAlign: "center" as const };
const ecosystemSubtext = { fontSize: "14px", color: "#6b6b6b", lineHeight: "22px", margin: "0 0 20px 0", textAlign: "center" as const };
const ecosystemStrip = { marginBottom: "0" };
const deviceCol = { width: "33.33%", verticalAlign: "top" as const, padding: "0 4px" };
const deviceCard = { backgroundColor: "#141414", borderRadius: "12px", padding: "0 0 16px 0", textAlign: "center" as const, border: "1px solid #1a1a1a", overflow: "hidden" as const };
const deviceImage = { backgroundColor: "#141414", height: "auto", width: "100%", display: "block" as const, borderRadius: "12px 12px 0 0" };
const deviceBadgeBase = { fontSize: "9px", fontWeight: "700" as const, letterSpacing: "1.5px", textTransform: "uppercase" as const, margin: "12px 0 4px 0", lineHeight: "1" };
const deviceBadgeOrange = { ...deviceBadgeBase, color: "#F97316" };
const deviceBadgeBlue = { ...deviceBadgeBase, color: "#3B82F6" };
const deviceBadgeRed = { ...deviceBadgeBase, color: "#EF4444" };
const deviceName = { fontSize: "13px", fontWeight: "600" as const, color: "#f5f5f5", margin: "0 0 10px 0" };
const exploreBtnBase = { fontSize: "11px", fontWeight: "600" as const, padding: "6px 16px", borderRadius: "50px", textDecoration: "none", display: "inline-block", letterSpacing: "0.5px", color: "#0a0a0a" };
const exploreBtnOrange = { ...exploreBtnBase, backgroundColor: "#F97316" };
const exploreBtnBlue = { ...exploreBtnBase, backgroundColor: "#3B82F6" };
const exploreBtnRed = { ...exploreBtnBase, backgroundColor: "#EF4444" };