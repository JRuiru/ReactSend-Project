import { Text, Section, Img, Row, Column, Hr, Button, Link } from "@react-email/components";
import * as React from "react";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";
import { firstName } from "../../components/klaviyo";
import {
  APP_STORE_URL,
  DEVICES,
  type DeviceKey,
  GOOGLE_PLAY_URL,
  IMAGES as LIBRARY,
  PAGES,
  image,
  tagged,
} from "../../components/links";

const SOURCE = "welcome-1";

const IMAGES = {
  hero: { src: image("lifestyle-celebration-toast"), width: 480, height: 480 },
  ecosystem: { src: image("og-ecosystem"), width: 480, height: 252 },
  app: { src: image("app-couch-download"), width: 480, height: 270 },
};

const DEVICE_COLORS: Record<DeviceKey, string> = {
  ring: "#F97316",
  scale: "#3B82F6",
  bp: "#EF4444",
  hydra: "#06B6D4",
  hema: "#A855F7",
};

const SHOWN: DeviceKey[] = ["ring", "scale", "bp", "hydra", "hema"];

export default function WelcomeBrandIntro() {
  return (
    <EmailLayout marketing preview="Welcome to SeeMyHealth. Here's a quick look at what we make.">
      {/* ── Hero ── */}
      <Img
        src={IMAGES.hero.src}
        width={IMAGES.hero.width}
        height={IMAGES.hero.height}
        alt="Friends raising a toast together outdoors"
        style={heroImage}
      />

      {/* ── Greeting ── */}
      <Section style={greetingSection}>
        <Text style={eyebrow}>Welcome to SeeMyHealth</Text>
        <Text style={heading}>Glad You're Here</Text>
        <Text style={paragraph}>
          Hi {firstName()}, thanks for joining us. We make devices that each look after one part of
          your day, and an app that puts them side by side. Here's a quick look.
        </Text>
      </Section>

      <Hr style={divider} />

      {/* ── The range ── */}
      <Section style={card}>
        <Img
          src={IMAGES.ecosystem.src}
          width={IMAGES.ecosystem.width}
          height={IMAGES.ecosystem.height}
          alt="The SeeMyHealth devices together"
          style={cardImage}
        />
        <Section style={cardBody}>
          <Text style={sectionLabel}>The Range</Text>
          <Text style={cardTitle}>Six Devices, One App</Text>
          <Text style={cardDesc}>
            A ring for sleep and heart rate, two scales for body composition, a cuff for blood
            pressure, a bottle for water and a small device for a few blood markers. The app keeps
            everything in one place.
          </Text>
        </Section>
      </Section>

      <Hr style={divider} />

      {/* ── Devices ── */}
      <Text style={sectionLabel}>Meet the Devices</Text>
      {SHOWN.map((key) => {
        const d = DEVICES[key];
        const img = LIBRARY[key];
        const href = tagged(d.url, "klaviyo", SOURCE);
        return (
          <Section key={key} style={deviceCard}>
            <Row>
              <Column style={deviceImageCol}>
                <Link href={href}>
                  <Img src={img.src} width="140" height="175" alt={img.alt} style={deviceImage} />
                </Link>
              </Column>
              <Column style={deviceBody}>
                <Text style={deviceName}>{d.name}</Text>
                <Text style={deviceDesc}>{d.line}</Text>
                <Button href={href} style={deviceButton(DEVICE_COLORS[key])}>
                  Have a Look
                </Button>
              </Column>
            </Row>
          </Section>
        );
      })}

      <Hr style={divider} />

      {/* ── The App ── */}
      <Section style={card}>
        <Img
          src={IMAGES.app.src}
          width={IMAGES.app.width}
          height={IMAGES.app.height}
          alt="Someone opening the SeeMyHealth app on the sofa"
          style={cardImage}
        />
        <Section style={cardBody}>
          <Text style={appLabel}>The App</Text>
          <Text style={cardTitle}>Everything in One Place</Text>
          <Text style={cardDesc}>
            Readings, sleep, meals and mood, side by side. Get the app now so it's ready when your
            first device arrives.
          </Text>
          <Text style={storeLine}>
            <Link href={APP_STORE_URL} style={storeLink}>
              App Store
            </Link>{" "}
            ·{" "}
            <Link href={GOOGLE_PLAY_URL} style={storeLink}>
              Google Play
            </Link>{" "}
            ·{" "}
            <Link href={tagged(PAGES.app, "klaviyo", SOURCE)} style={storeLink}>
              About the app
            </Link>
          </Text>
        </Section>
      </Section>

      <Hr style={divider} />

      {/* ── Final CTA ── */}
      <Section style={ctaCenter}>
        <PrimaryButton href={tagged(PAGES.shop, "klaviyo", SOURCE)}>Explore the Shop</PrimaryButton>
      </Section>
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

const greetingSection = {
  marginBottom: "8px",
};

const eyebrow = {
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#8a8a8a",
  letterSpacing: "3px",
  textTransform: "uppercase" as const,
  margin: "0 0 6px 0",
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
  margin: "0 0 16px 0",
};

const divider = {
  borderColor: "#1a1a1a",
  margin: "36px 0",
};

const ctaCenter = {
  textAlign: "center" as const,
  margin: "0 0 16px 0",
};

const card = {
  borderRadius: "12px",
  overflow: "hidden" as const,
  border: "1px solid #1a1a1a",
  backgroundColor: "#141414",
};

const cardImage = {
  width: "100%",
  height: "auto",
  display: "block" as const,
  borderRadius: "12px 12px 0 0",
  backgroundColor: "#141414",
};

const cardBody = {
  padding: "20px 24px 24px",
};

const cardTitle = {
  fontSize: "20px",
  fontWeight: "700" as const,
  color: "#f5f5f5",
  margin: "0 0 8px 0",
};

const cardDesc = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#8a8a8a",
  margin: "0",
};

// ── Device cards ──

const deviceCard = {
  borderRadius: "12px",
  border: "1px solid #1a1a1a",
  backgroundColor: "#141414",
  padding: "12px",
  marginBottom: "12px",
};

const deviceImageCol = {
  width: "152px",
  verticalAlign: "top" as const,
};

const deviceImage = {
  display: "block" as const,
  borderRadius: "8px",
  backgroundColor: "#1f1f1f",
};

const deviceBody = {
  verticalAlign: "top" as const,
  paddingLeft: "8px",
};

const deviceName = {
  fontSize: "18px",
  fontWeight: "700" as const,
  color: "#f5f5f5",
  margin: "4px 0 6px 0",
};

const deviceDesc = {
  fontSize: "14px",
  lineHeight: "21px",
  color: "#8a8a8a",
  margin: "0 0 12px 0",
};

const deviceButton = (color: string) => ({
  backgroundColor: color,
  color: "#ffffff",
  padding: "8px 18px",
  borderRadius: "12px",
  fontSize: "12px",
  fontWeight: "600" as const,
  textDecoration: "none",
  display: "inline-block",
  letterSpacing: "0.5px",
});

// ── App card ──

const appLabel = {
  fontSize: "10px",
  fontWeight: "700" as const,
  color: "#22c55e",
  letterSpacing: "2px",
  textTransform: "uppercase" as const,
  margin: "0 0 8px 0",
};

const storeLine = {
  fontSize: "14px",
  color: "#8a8a8a",
  margin: "16px 0 0 0",
};

const storeLink = {
  color: "#f5f5f5",
  textDecoration: "underline",
};
