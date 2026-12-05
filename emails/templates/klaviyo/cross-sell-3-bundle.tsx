import {
  Text,
  Section,
  Img,
  Row,
  Column,
  Hr,
  Button,
  Link,
} from "@react-email/components";
import * as React from "react";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";
import { COUPONS, coupon, firstName } from "../../components/klaviyo";
import { DEVICES, PAGES, image, tagged } from "../../components/links";

const IMAGES = {
  hero: image("ring-gold-shh-portrait"),
  ring: image("ring-gold-portrait-email"),
  scale: image("scale-bathroom-stepon-v3"),
  hydra: image("bottle-black-gym-v2"),
};

const DEVICE_COLORS = {
  ring: "#F97316",
  scale: "#3B82F6",
  hydra: "#06B6D4",
};

const link = (url: string) => tagged(url, "klaviyo", "cross-sell-3");

export default function CrossSellBundle() {
  return (
    <EmailLayout marketing preview="A thank you for being a customer: 15% off your next device.">

      {/* ── Hero Image ── */}
      <Section style={heroSection}>
        <Img
          src={IMAGES.hero}
          width="480"
          height="600"
          alt="Ring One in Aurora Gold, worn on a raised finger"
          style={img}
        />
      </Section>

      {/* ── Greeting ── */}
      <Section style={greetingSection}>
        <Text style={heroTagline}>Customer offer</Text>
        <Text style={heading}>This One's for You</Text>
        <Text style={paragraph}>
          Hi {firstName()}, thanks for being with us. Here's 15% off your next
          device, so you can add another part of your day to the picture.
        </Text>
      </Section>

      {/* ── Discount Card ── */}
      <Section style={discountCard}>
        <Text style={discountLabel}>CUSTOMER OFFER</Text>
        <Text style={discountAmount}>15% OFF</Text>
        <Text style={discountDesc}>
          Your next device. Use this code at checkout.
        </Text>
        <Section style={couponBox}>
          <Text style={couponCode}>{coupon(COUPONS.crossSell)}</Text>
        </Section>
        <Text style={discountNote}>
          One-time use.
        </Text>
      </Section>

      <Hr style={divider} />

      {/* ── Expand Your Setup ── */}
      <Text style={sectionLabel}>EXPAND YOUR SET</Text>

      {/* Ring One */}
      <Section style={deviceCard}>
        <Img src={IMAGES.ring} width="480" height="600" alt="Ring One in Aurora Gold, worn on a finger" style={img} />
        <Section style={deviceBody}>
          <Text style={deviceBadge(DEVICE_COLORS.ring)}>WEARABLE</Text>
          <Text style={deviceName}>Ring One</Text>
          <Text style={deviceDesc}>{DEVICES.ring.line}</Text>
          <Section style={{ marginTop: "16px" }}>
            <Button href={link(DEVICES.ring.url)} style={deviceButton(DEVICE_COLORS.ring)}>
              Shop Ring One
            </Button>
          </Section>
        </Section>
      </Section>

      {/* The Scale */}
      <Section style={deviceCard}>
        <Img src={IMAGES.scale} width="480" height="397" alt="Stepping on The Scale in the bathroom" style={img} />
        <Section style={deviceBody}>
          <Text style={deviceBadge(DEVICE_COLORS.scale)}>BODY COMPOSITION</Text>
          <Text style={deviceName}>The Scale</Text>
          <Text style={deviceDesc}>
            Body fat, muscle mass, visceral fat and more. 14 numbers from one step,
            for everyone in the house.
          </Text>
          <Section style={{ marginTop: "16px" }}>
            <Button href={link(DEVICES.scale.url)} style={deviceButton(DEVICE_COLORS.scale)}>
              Shop The Scale
            </Button>
          </Section>
        </Section>
      </Section>

      {/* Hydra One */}
      <Section style={deviceCard}>
        <Img src={IMAGES.hydra} width="480" height="612" alt="Hydra One at the gym" style={img} />
        <Section style={deviceBody}>
          <Text style={deviceBadge(DEVICE_COLORS.hydra)}>HYDRATION</Text>
          <Text style={deviceName}>Hydra One</Text>
          <Text style={deviceDesc}>
            Twelve lights round the lid fill up as your day goes. Full ring, goal
            done. No phone needed.
          </Text>
          <Section style={{ marginTop: "16px" }}>
            <Button href={link(DEVICES.hydra.url)} style={deviceButton(DEVICE_COLORS.hydra)}>
              Shop Hydra One
            </Button>
          </Section>
        </Section>
      </Section>

      <Hr style={divider} />

      {/* ── Policies ── */}
      <Section style={guaranteeSection}>
        <Row>
          <Column style={guaranteeCol}>
            <Text style={guaranteeCheck}>&#10003;</Text>
            <Text style={guaranteeTitle}>
              <Link href={PAGES.shipping} style={policyLink}>Free Shipping on Qualifying Orders</Link>
            </Text>
          </Column>
          <Column style={guaranteeCol}>
            <Text style={guaranteeCheck}>&#10003;</Text>
            <Text style={guaranteeTitle}>
              <Link href={PAGES.shipping} style={policyLink}>30-Day Returns</Link>
            </Text>
          </Column>
          <Column style={guaranteeCol}>
            <Text style={guaranteeCheck}>&#10003;</Text>
            <Text style={guaranteeTitle}>
              <Link href={PAGES.warranty} style={policyLink}>1-Year Limited Warranty</Link>
            </Text>
          </Column>
        </Row>
      </Section>

      <Section style={{ ...ctaCenter, marginTop: "32px" }}>
        <PrimaryButton href={link(PAGES.shop)}>
          Shop Now, 15% Off
        </PrimaryButton>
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

const policyLink = {
  color: "#f5f5f5",
  textDecoration: "underline",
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
  margin: "0 0 16px 0",
};

const divider = {
  borderColor: "#1a1a1a",
  margin: "36px 0",
};

const ctaCenter = {
  textAlign: "center" as const,
  margin: "28px 0 0 0",
};

// ── Discount card ──

const discountCard = {
  backgroundColor: "#0d2618",
  border: "1px solid #1a4d30",
  borderRadius: "12px",
  padding: "24px",
  textAlign: "center" as const,
  marginTop: "16px",
};

const discountLabel = {
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#22c55e",
  letterSpacing: "2px",
  textTransform: "uppercase" as const,
  margin: "0 0 4px 0",
};

const discountAmount = {
  fontSize: "36px",
  fontWeight: "700" as const,
  color: "#22c55e",
  margin: "0 0 8px 0",
};

const discountDesc = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#a3a3a3",
  margin: "0 0 16px 0",
};

const couponBox = {
  backgroundColor: "#0a0a0a",
  border: "2px dashed #1a4d30",
  borderRadius: "8px",
  padding: "12px 20px",
  display: "inline-block" as const,
  marginBottom: "12px",
};

const couponCode = {
  fontSize: "20px",
  fontWeight: "700" as const,
  color: "#ffffff",
  letterSpacing: "3px",
  fontFamily: "monospace",
  margin: "0",
};

const discountNote = {
  fontSize: "12px",
  color: "#6b6b6b",
  margin: "0",
};

// ── Device cards ──

const deviceCard = {
  borderRadius: "12px",
  overflow: "hidden" as const,
  marginBottom: "16px",
  border: "1px solid #1a1a1a",
  backgroundColor: "#141414",
};

const deviceBody = {
  padding: "20px 24px 24px",
};

const deviceBadge = (color: string) => ({
  fontSize: "10px",
  fontWeight: "700" as const,
  color: color,
  letterSpacing: "2px",
  margin: "0 0 8px 0",
  textTransform: "uppercase" as const,
});

const deviceName = {
  fontSize: "20px",
  fontWeight: "700" as const,
  color: "#f5f5f5",
  margin: "0 0 8px 0",
};

const deviceDesc = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#8a8a8a",
  margin: "0",
};

const deviceButton = (color: string) => ({
  backgroundColor: color,
  color: "#ffffff",
  padding: "10px 22px",
  borderRadius: "50px",
  fontSize: "12px",
  fontWeight: "600" as const,
  textDecoration: "none",
  display: "inline-block",
  letterSpacing: "0.5px",
  textTransform: "uppercase" as const,
});

// ── Guarantee row ──

const guaranteeSection = {
  padding: "0",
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
  margin: "0 0 2px 0",
};
