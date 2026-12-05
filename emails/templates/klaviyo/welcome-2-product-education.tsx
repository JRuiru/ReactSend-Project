import { Text, Section, Img, Hr } from "@react-email/components";
import * as React from "react";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";
import { GetTheApp } from "../../components/CompleteYourSet";
import { firstName } from "../../components/klaviyo";
import { PAGES, image, tagged } from "../../components/links";

const SOURCE = "welcome-2";

const HERO = { src: image("ring-sleeping"), width: 480, height: 480 };

const STEPS = [
  {
    label: "STEP 01",
    title: "Wear, Step, Sip",
    text: "Wear Ring One to bed. Step on The Scale in the morning. Drink from Hydra One through the day. Each device picks up its part on its own, with nothing to log by hand.",
    image: { src: image("fitness-sprint-motion"), width: 480, height: 270, alt: "Someone sprinting outdoors" },
  },
  {
    label: "STEP 02",
    title: "It Syncs Itself",
    text: "Readings reach the SeeMyHealth app over Bluetooth. No cables. Open the app and they're there.",
    image: { src: image("app-hero-triple-phones"), width: 480, height: 360, alt: "The SeeMyHealth app on three phones" },
  },
  {
    label: "STEP 03",
    title: "See It Side by Side",
    text: "Sleep, weight, water and more on one timeline, so you can spot what moves together over the weeks.",
    image: { src: image("app-goals-achieved"), width: 480, height: 600, alt: "Goals met for the day in the SeeMyHealth app" },
  },
  {
    label: "STEP 04",
    title: "Make It Yours",
    text: "Set your own goals, join challenges with friends and watch your progress build, at your own pace.",
    image: { src: image("app-community-challenges"), width: 480, height: 360, alt: "Community challenges in the SeeMyHealth app" },
  },
];

export default function WelcomeProductEducation() {
  return (
    <EmailLayout marketing preview="How SeeMyHealth devices work together, in four steps.">
      {/* ── Hero ── */}
      <Img
        src={HERO.src}
        width={HERO.width}
        height={HERO.height}
        alt="Someone asleep wearing Ring One"
        style={heroImage}
      />

      {/* ── Greeting ── */}
      <Section style={greetingSection}>
        <Text style={eyebrow}>How It Works</Text>
        <Text style={heading}>Four Simple Steps</Text>
        <Text style={paragraph}>
          Hi {firstName()}, each SeeMyHealth device looks after a different part of your day.
          Together they build one picture, all in one app. Here's how.
        </Text>
      </Section>

      <Hr style={divider} />

      {STEPS.map((s) => (
        <Section key={s.label} style={stepCard}>
          <Img src={s.image.src} width={s.image.width} height={s.image.height} alt={s.image.alt} style={stepImage} />
          <Section style={stepBody}>
            <Text style={stepLabel}>{s.label}</Text>
            <Text style={stepTitle}>{s.title}</Text>
            <Text style={stepDesc}>{s.text}</Text>
          </Section>
        </Section>
      ))}

      {/* ── CTA ── */}
      <Section style={ctaCenter}>
        <PrimaryButton href={tagged(PAGES.shop, "klaviyo", SOURCE)}>Explore the Shop</PrimaryButton>
      </Section>

      <GetTheApp source="klaviyo" />
    </EmailLayout>
  );
}

// ── Styles ──

const heroImage = {
  width: "100%",
  height: "auto",
  display: "block" as const,
  borderRadius: "12px",
  backgroundColor: "#141414",
  marginBottom: "28px",
};

const eyebrow = {
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#8a8a8a",
  letterSpacing: "3px",
  textTransform: "uppercase" as const,
  margin: "0 0 6px 0",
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

const divider = {
  borderColor: "#1a1a1a",
  margin: "36px 0",
};

const ctaCenter = {
  textAlign: "center" as const,
  margin: "28px 0 0 0",
};

// ── Step cards ──

const stepCard = {
  borderRadius: "12px",
  overflow: "hidden" as const,
  marginBottom: "16px",
  border: "1px solid #1a1a1a",
  backgroundColor: "#141414",
};

const stepImage = {
  width: "100%",
  height: "auto",
  display: "block" as const,
  borderRadius: "12px 12px 0 0",
  backgroundColor: "#141414",
};

const stepBody = {
  padding: "20px 24px 24px",
};

const stepLabel = {
  fontSize: "10px",
  fontWeight: "700" as const,
  color: "#F97316",
  letterSpacing: "2px",
  margin: "0 0 4px 0",
};

const stepTitle = {
  fontSize: "20px",
  fontWeight: "700" as const,
  color: "#f5f5f5",
  margin: "0 0 8px 0",
};

const stepDesc = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#8a8a8a",
  margin: "0",
};
