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
  ringProduct: image("ring-gold-woman-casual"),
};

export default function WinbackLastChance() {
  return (
    <EmailLayout marketing preview="15% off your next order, to welcome you back.">

      {/* ── Hero Image ── */}
      <Section style={heroSection}>
        <Img
          src={IMAGES.hero}
          width="480"
          height="600"
          alt="Ring One in Aurora Gold, worn with a finger to the lips"
          style={heroImage}
        />
        <Section style={heroOverlay} className="force-white">
          <Text style={heroTagline}>WELCOME BACK OFFER</Text>
          <Text style={heroTitle}>One More Chance</Text>
        </Section>
      </Section>

      {/* ── Greeting ── */}
      <Section style={greetingSection}>
        <Text style={heading}>
          We'd Love to Have You Back
        </Text>
        <Text style={paragraph}>
          Hi {firstName()}, it's been a while since you visited SeeMyHealth. As
          a thank you for being part of it, here's an offer just for you.
        </Text>
      </Section>

      {/* ── Discount Card ── */}
      <Section style={discountCard}>
        <Text style={discountLabel}>WELCOME BACK</Text>
        <Text style={discountAmount}>15% OFF</Text>
        <Text style={discountDesc}>
          Use this code at checkout on your next order.
        </Text>
        <Section style={couponBox}>
          <Text style={couponCode}>{coupon(COUPONS.winback)}</Text>
        </Section>
        <Text style={discountNote}>
          This code is yours alone and works once.
        </Text>
      </Section>

      <Hr style={divider} />

      {/* ── Ring One Card ── */}
      <Text style={sectionLabel}>WORTH A LOOK</Text>
      <Text style={sectionHeading}>Start With Ring One</Text>

      <Section style={deviceCard}>
        <Img
          src={IMAGES.ringProduct}
          width="480"
          height="480"
          alt="Someone wearing Ring One in Aurora Gold"
          style={deviceImage}
        />
        <Section style={deviceBody}>
          <Text style={deviceBadge}>WEARABLE</Text>
          <Text style={deviceName}>Ring One</Text>
          <Text style={deviceDesc}>
            {DEVICES.ring.line} Light, deep and REM sleep, HRV, SpO2 and skin
            temperature, picked up in the background.
          </Text>
          <Section style={{ marginTop: "16px" }}>
            <Button href={tagged(DEVICES.ring.url, "klaviyo", "winback-3")} style={deviceButton}>
              Shop Ring One
            </Button>
          </Section>
        </Section>
      </Section>

      <Hr style={divider} />

      {/* ── Guarantee Row ── */}
      <Section style={guaranteeCard}>
        <Row>
          <Column style={guaranteeCol}>
            <Text style={guaranteeCheck}>&#10003;</Text>
            <Link href={PAGES.shipping} style={guaranteeLink}>
              <Text style={guaranteeTitle}>Free Shipping</Text>
              <Text style={guaranteeDesc}>On qualifying orders</Text>
            </Link>
          </Column>
          <Column style={guaranteeCol}>
            <Text style={guaranteeCheck}>&#10003;</Text>
            <Link href={PAGES.shipping} style={guaranteeLink}>
              <Text style={guaranteeTitle}>30-Day Returns</Text>
              <Text style={guaranteeDesc}>See the returns policy</Text>
            </Link>
          </Column>
          <Column style={guaranteeCol}>
            <Text style={guaranteeCheck}>&#10003;</Text>
            <Link href={PAGES.warranty} style={guaranteeLink}>
              <Text style={guaranteeTitle}>1-Year Warranty</Text>
              <Text style={guaranteeDesc}>Limited warranty</Text>
            </Link>
          </Column>
        </Row>
      </Section>

      <Hr style={divider} />

      {/* ── Final CTA ── */}
      <Section style={ctaCenter}>
        <PrimaryButton href={tagged(PAGES.shop, "klaviyo", "winback-3")}>
          Shop Now, 15% Off
        </PrimaryButton>
      </Section>

      <Text style={footerNote}>
        This is the last email in this series. Thank you for being part of
        SeeMyHealth.
      </Text>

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
  margin: "0 0 8px 0",
};

const sectionHeading = {
  fontSize: "22px",
  fontWeight: "700" as const,
  color: "#f5f5f5",
  margin: "0 0 16px 0",
  letterSpacing: "-0.3px",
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
  padding: "28px 24px",
  textAlign: "center" as const,
  marginTop: "16px",
};

const discountLabel = {
  margin: "0 0 4px 0",
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#22c55e",
  letterSpacing: "3px",
  textTransform: "uppercase" as const,
};

const discountAmount = {
  margin: "0 0 8px 0",
  fontSize: "36px",
  fontWeight: "700" as const,
  color: "#22c55e",
  letterSpacing: "-0.5px",
};

const discountDesc = {
  margin: "0 0 16px 0",
  fontSize: "14px",
  lineHeight: "22px",
  color: "#a3a3a3",
};

const couponBox = {
  backgroundColor: "#0a0a0a",
  border: "2px dashed #1a4d30",
  borderRadius: "8px",
  padding: "12px 24px",
  display: "inline-block" as const,
  marginBottom: "12px",
};

const couponCode = {
  margin: "0",
  fontSize: "20px",
  fontWeight: "700" as const,
  color: "#ffffff",
  letterSpacing: "3px",
  fontFamily: "monospace",
};

const discountNote = {
  margin: "0",
  fontSize: "12px",
  color: "#6b6b6b",
};

// ── Device card ──

const deviceCard = {
  borderRadius: "12px",
  overflow: "hidden" as const,
  marginBottom: "16px",
  border: "1px solid #1a1a1a",
  backgroundColor: "#141414",
};

const deviceImage = {
  width: "100%",
  height: "auto",
  display: "block" as const,
  borderRadius: "12px 12px 0 0",
  backgroundColor: "#141414",
};

const guaranteeLink = {
  textDecoration: "none",
  display: "block" as const,
};

const deviceBody = {
  padding: "20px 24px 24px",
};

const deviceBadge = {
  fontSize: "10px",
  fontWeight: "700" as const,
  color: "#F97316",
  letterSpacing: "2px",
  margin: "0 0 8px 0",
  textTransform: "uppercase" as const,
};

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

const deviceButton = {
  backgroundColor: "#F97316",
  color: "#ffffff",
  padding: "10px 22px",
  borderRadius: "50px",
  fontSize: "12px",
  fontWeight: "600" as const,
  textDecoration: "none",
  display: "inline-block",
  letterSpacing: "0.5px",
  textTransform: "uppercase" as const,
};

// ── Guarantee row ──

const guaranteeCard = {
  backgroundColor: "#141414",
  border: "1px solid #1a1a1a",
  borderRadius: "12px",
  padding: "24px 16px",
};

const guaranteeCol = {
  width: "33.33%",
  textAlign: "center" as const,
  verticalAlign: "top" as const,
};

const guaranteeCheck = {
  margin: "0 0 6px 0",
  fontSize: "18px",
  color: "#22c55e",
  fontWeight: "700" as const,
  textAlign: "center" as const,
};

const guaranteeTitle = {
  margin: "0 0 2px 0",
  fontSize: "13px",
  fontWeight: "600" as const,
  color: "#f5f5f5",
  textAlign: "center" as const,
};

const guaranteeDesc = {
  margin: "0",
  fontSize: "11px",
  color: "#6b6b6b",
  textAlign: "center" as const,
};




// ── Footer ──

const footerNote = {
  fontSize: "13px",
  color: "#525252",
  textAlign: "center" as const,
  margin: "0",
  lineHeight: "20px",
};
