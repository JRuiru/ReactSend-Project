import { Text, Section, Img, Row, Column, Hr, Button, Link } from "@react-email/components";
import * as React from "react";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";
import { COUPONS, coupon, hiFirstName } from "../../components/klaviyo";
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

const SOURCE = "welcome-4";

const IMAGES = {
  hero: { src: image("ring-gold-shh-portrait"), width: 480, height: 600 },
  app: { src: image("app-hero-triple-phones"), width: 480, height: 360 },
};

const DEVICE_COLORS: Record<DeviceKey, string> = {
  ring: "#F97316",
  scale: "#3B82F6",
  bp: "#EF4444",
  hydra: "#06B6D4",
  hema: "#A855F7",
};

const SHOWN: DeviceKey[] = ["ring", "scale", "hydra"];

/** The welcome coupon (Klaviyo coupon WELCOME10): 10% off. Keep this figure in step with the coupon. */
const OFFER = "10%";

export default function WelcomeFirstPurchase() {
  return (
    <EmailLayout marketing preview={`Your welcome offer: ${OFFER} off your first order.`} title="Your Offer">
      {/* ── Hero ── */}
      <Img
        src={IMAGES.hero.src}
        width={IMAGES.hero.width}
        height={IMAGES.hero.height}
        alt="Ring One in Aurora Gold, worn on a finger held to the lips"
        style={heroImage}
      />

      {/* ── Greeting ── */}
      <Section style={{ marginBottom: "8px" }}>
        <Text style={eyebrow}>Welcome Offer</Text>
        <Text style={heading}>Ready When You Are</Text>
        <Text style={paragraph}>
          {hiFirstName()} here's {OFFER} off your first SeeMyHealth order, whenever you're ready to
          start.
        </Text>
      </Section>

      {/* ── Discount Card ── */}
      <Section style={discountCard}>
        <Text style={discountLabel}>WELCOME OFFER</Text>
        <Text style={discountAmount}>{OFFER} OFF</Text>
        <Text style={discountDesc}>Your first order. Enter this code at checkout.</Text>
        <Section style={couponBox}>
          <Text style={couponCode}>{coupon(COUPONS.welcome)}</Text>
        </Section>
        <Text style={discountNote}>This code is yours alone.</Text>
      </Section>

      <Hr style={divider} />

      {/* ── Where to start ── */}
      <Text style={sectionLabel}>Where to Start</Text>
      <Text style={sectionHeading}>Pick the Part of Your Day</Text>
      <Text style={sectionSubtext}>
        Each device looks after something different. Start with one and add the rest whenever you
        like.
      </Text>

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

      <Text style={rangeLine}>
        <Link href={tagged(PAGES.shop, "klaviyo", SOURCE)} style={rangeLink}>
          See all six devices
        </Link>
      </Text>

      <Hr style={divider} />

      {/* ── Shipping, returns, warranty (as the site states them) ── */}
      <Section style={guaranteeRow}>
        <Row>
          <Column style={guaranteeCol}>
            <Text style={guaranteeIcon}>&#10003;</Text>
            <Link href={tagged(PAGES.shipping, "klaviyo", SOURCE)} style={guaranteeTitle}>
              Free Shipping on Qualifying Orders
            </Link>
          </Column>
          <Column style={guaranteeCol}>
            <Text style={guaranteeIcon}>&#10003;</Text>
            <Link href={tagged(PAGES.shipping, "klaviyo", SOURCE)} style={guaranteeTitle}>
              30-Day Returns
            </Link>
          </Column>
          <Column style={guaranteeCol}>
            <Text style={guaranteeIcon}>&#10003;</Text>
            <Link href={tagged(PAGES.warranty, "klaviyo", SOURCE)} style={guaranteeTitle}>
              1-Year Limited Warranty
            </Link>
          </Column>
        </Row>
      </Section>

      <Hr style={divider} />

      {/* ── App teaser ── */}
      <Img
        src={IMAGES.app.src}
        width={IMAGES.app.width}
        height={IMAGES.app.height}
        alt={LIBRARY.app.alt}
        style={fullImage}
      />
      <Section style={{ textAlign: "center" as const, marginTop: "16px" }}>
        <Text style={sectionHeading}>All Your Data, One App</Text>
        <Text style={sectionSubtext}>
          Get the SeeMyHealth app now so it's ready when your devices arrive.{" "}
          <Link href={APP_STORE_URL} style={rangeLink}>
            App Store
          </Link>{" "}
          ·{" "}
          <Link href={GOOGLE_PLAY_URL} style={rangeLink}>
            Google Play
          </Link>
        </Text>
      </Section>

      {/* ── Final CTA ── */}
      <Section style={ctaCenter}>
        <PrimaryButton href={tagged(PAGES.shop, "klaviyo", SOURCE)}>Use My {OFFER} Off</PrimaryButton>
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

const eyebrow = {
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#22c55e",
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
  margin: "0 0 8px 0",
};

const sectionHeading = {
  fontSize: "22px",
  fontWeight: "700" as const,
  color: "#f5f5f5",
  margin: "0 0 8px 0",
  letterSpacing: "-0.3px",
};

const sectionSubtext = {
  fontSize: "15px",
  color: "#8a8a8a",
  lineHeight: "24px",
  margin: "0 0 24px 0",
};

const divider = {
  borderColor: "#1a1a1a",
  margin: "36px 0",
};

const ctaCenter = {
  textAlign: "center" as const,
  margin: "28px 0 0 0",
};

// ── Discount ──

const discountCard = {
  backgroundColor: "#0d2618",
  border: "1px solid #1a4d30",
  borderRadius: "12px",
  padding: "32px 24px",
  textAlign: "center" as const,
  marginTop: "24px",
};

const discountLabel = {
  margin: "0 0 4px 0",
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#22c55e",
  letterSpacing: "3px",
};

const discountAmount = {
  margin: "0 0 12px 0",
  fontSize: "42px",
  fontWeight: "700" as const,
  color: "#22c55e",
  letterSpacing: "-1px",
};

const discountDesc = {
  margin: "0 0 20px 0",
  fontSize: "15px",
  lineHeight: "24px",
  color: "#a3a3a3",
};

const couponBox = {
  backgroundColor: "#0a0a0a",
  border: "2px dashed #1a4d30",
  borderRadius: "8px",
  padding: "14px 24px",
  display: "inline-block" as const,
  marginBottom: "12px",
};

const couponCode = {
  margin: "0",
  fontSize: "22px",
  fontWeight: "700" as const,
  color: "#ffffff",
  letterSpacing: "4px",
  fontFamily: "monospace",
};

const discountNote = {
  margin: "0",
  fontSize: "12px",
  color: "#6b6b6b",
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

const rangeLine = {
  fontSize: "14px",
  textAlign: "center" as const,
  margin: "8px 0 0 0",
};

const rangeLink = {
  color: "#d4d4d4",
  textDecoration: "underline",
};

// ── Guarantee ──

const guaranteeRow = {
  backgroundColor: "#141414",
  border: "1px solid #1a1a1a",
  borderRadius: "12px",
  padding: "24px 16px",
};

const guaranteeCol = {
  width: "33.33%",
  textAlign: "center" as const,
  verticalAlign: "top" as const,
  padding: "0 4px",
};

const guaranteeIcon = {
  margin: "0 0 4px 0",
  fontSize: "16px",
  color: "#22c55e",
  fontWeight: "700" as const,
  textAlign: "center" as const,
};

const guaranteeTitle = {
  fontSize: "13px",
  fontWeight: "600" as const,
  color: "#f5f5f5",
  textDecoration: "none",
};

const fullImage = {
  width: "100%",
  height: "auto",
  display: "block" as const,
  borderRadius: "12px",
  backgroundColor: "#141414",
};
