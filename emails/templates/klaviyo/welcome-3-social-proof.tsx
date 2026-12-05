import { Text, Section, Img, Row, Column, Hr, Link } from "@react-email/components";
import * as React from "react";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";
import { firstName } from "../../components/klaviyo";
import { DEVICES, PAGES, image, tagged } from "../../components/links";

const SOURCE = "welcome-3";

// What each device does in an ordinary day, in the words of its seemyhealth.ai page
// (seemyhealth-site/src/data/products.ts). No reviews or figures: add real, verified ones only.
const DAY = [
  {
    key: "ring" as const,
    image: { src: image("ring-sleeping"), width: 480, height: 480, alt: "Someone asleep wearing Ring One" },
    label: "Overnight",
    title: "Ring One Reads Your Night",
    text: "Light, deep and REM, plus overnight HRV and skin temperature. By morning there's a recovery score waiting, so you can plan your day around the night you actually had.",
  },
  {
    key: "scale" as const,
    image: { src: image("scale-bathroom-stepon-v3"), width: 480, height: 397, alt: "Stepping onto The Scale in a bathroom" },
    label: "Morning",
    title: "The Scale Looks Past the Number",
    text: "Body fat, muscle mass, visceral fat and more, 14 numbers from one step. Daily weight wobbles; the trend shows what's really changing across weeks.",
  },
  {
    key: "hydra" as const,
    image: { src: image("bottle-black-bedside"), width: 480, height: 611, alt: "Hydra One on a bedside table" },
    label: "All Day",
    title: "Hydra One Notices Every Sip",
    text: "The sensor picks up each sip and the app updates on its own. Twelve lights round the lid fill up as your day goes. Full ring, goal done.",
  },
  {
    key: "bp" as const,
    image: { src: image("bp-doctor-sharing"), width: 480, height: 270, alt: "Looking over blood pressure readings in the app" },
    label: "Morning and Evening",
    title: "BP Monitor Builds Your History",
    text: "Wrap the cuff and press the button. About 30 seconds later your reading is on the screen and in the app, and you choose who else gets to see it.",
  },
];

export default function WelcomeSocialProof() {
  return (
    <EmailLayout marketing preview="A day with SeeMyHealth, device by device.">
      {/* ── Greeting ── */}
      <Section style={greetingSection}>
        <Text style={eyebrow}>A Day With SeeMyHealth</Text>
        <Text style={heading}>What Each Device Does</Text>
        <Text style={paragraph}>
          Hi {firstName()}, here's how the devices fit into an ordinary day, from the moment you wake
          up to the moment you switch off.
        </Text>
      </Section>

      <Hr style={divider} />

      {DAY.map((d) => {
        const href = tagged(DEVICES[d.key].url, "klaviyo", SOURCE);
        return (
          <Section key={d.key} style={card}>
            <Link href={href}>
              <Img
                src={d.image.src}
                width={d.image.width}
                height={d.image.height}
                alt={d.image.alt}
                style={cardImage}
              />
            </Link>
            <Section style={cardBody}>
              <Text style={cardLabel}>{d.label}</Text>
              <Text style={cardTitle}>{d.title}</Text>
              <Text style={cardText}>{d.text}</Text>
              <Link href={href} style={cardLink}>
                More about {DEVICES[d.key].name}
              </Link>
            </Section>
          </Section>
        );
      })}

      <Hr style={divider} />

      {/* ── Promises (as the site states them) ── */}
      <Section style={guaranteeSection}>
        <Row>
          <Column style={guaranteeCol}>
            <Text style={guaranteeCheck}>&#10003;</Text>
            <Link href={tagged(PAGES.shipping, "klaviyo", SOURCE)} style={guaranteeTitle}>
              Free Shipping on Qualifying Orders
            </Link>
          </Column>
          <Column style={guaranteeCol}>
            <Text style={guaranteeCheck}>&#10003;</Text>
            <Link href={tagged(PAGES.shipping, "klaviyo", SOURCE)} style={guaranteeTitle}>
              30-Day Returns
            </Link>
          </Column>
          <Column style={guaranteeCol}>
            <Text style={guaranteeCheck}>&#10003;</Text>
            <Link href={tagged(PAGES.warranty, "klaviyo", SOURCE)} style={guaranteeTitle}>
              1-Year Limited Warranty
            </Link>
          </Column>
        </Row>
      </Section>

      <Section style={ctaCenter}>
        <PrimaryButton href={tagged(PAGES.shop, "klaviyo", SOURCE)}>Explore the Shop</PrimaryButton>
      </Section>
    </EmailLayout>
  );
}

// ── Styles ──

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

const divider = {
  borderColor: "#1a1a1a",
  margin: "36px 0",
};

const ctaCenter = {
  textAlign: "center" as const,
  margin: "28px 0 0 0",
};

const card = {
  borderRadius: "12px",
  overflow: "hidden" as const,
  marginBottom: "16px",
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

const cardLabel = {
  fontSize: "10px",
  fontWeight: "700" as const,
  color: "#F97316",
  letterSpacing: "2px",
  textTransform: "uppercase" as const,
  margin: "0 0 8px 0",
};

const cardTitle = {
  fontSize: "18px",
  fontWeight: "700" as const,
  color: "#f5f5f5",
  margin: "0 0 8px 0",
};

const cardText = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#8a8a8a",
  margin: "0 0 12px 0",
};

const cardLink = {
  fontSize: "13px",
  color: "#d4d4d4",
  textDecoration: "underline",
};

const guaranteeSection = {
  backgroundColor: "#0d2618",
  border: "1px solid #1a4d30",
  borderRadius: "12px",
  padding: "20px 16px",
};

const guaranteeCol = {
  width: "33.33%",
  textAlign: "center" as const,
  verticalAlign: "top" as const,
  padding: "0 4px",
};

const guaranteeCheck = {
  fontSize: "20px",
  fontWeight: "700" as const,
  color: "#22c55e",
  margin: "0 0 4px 0",
};

const guaranteeTitle = {
  fontSize: "13px",
  fontWeight: "600" as const,
  color: "#f5f5f5",
  textDecoration: "none",
};
