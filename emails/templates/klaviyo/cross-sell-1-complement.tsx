import {
  Text,
  Section,
  Img,
  Hr,
  Button,
} from "@react-email/components";
import * as React from "react";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";
import { hiFirstName } from "../../components/klaviyo";
import { DEVICES, PAGES, image, tagged } from "../../components/links";

const IMAGES = {
  hero: image("og-ecosystem"),
  ring: image("ring-gold-portrait-email"),
  scale: image("scale-bathroom-stepon-v3"),
  hydra: image("bottle-black-gym-v2"),
};

const DEVICE_COLORS = {
  ring: "#F97316",
  scale: "#3B82F6",
  hydra: "#06B6D4",
};

const link = (url: string) => tagged(url, "klaviyo", "cross-sell-1");

export default function CrossSellComplement() {
  return (
    <EmailLayout marketing preview="One device sees part of your day. Here's what pairs well with it.">

      {/* ── Hero Image ── */}
      <Section style={heroSection}>
        <Img
          src={IMAGES.hero}
          width="480"
          height="252"
          alt="The SeeMyHealth devices together"
          style={img}
        />
      </Section>

      {/* ── Greeting ── */}
      <Section style={greetingSection}>
        <Text style={heroTagline}>Better together</Text>
        <Text style={heading}>Complete the Picture</Text>
        <Text style={paragraph}>
          {hiFirstName()} your device is looking after one part of your day. Add
          another and the app puts them side by side, so you can see how your sleep,
          your body and your water line up.
        </Text>
      </Section>

      <Hr style={divider} />

      {/* ── Recommended Devices ── */}
      <Text style={sectionLabel}>Pairs well with yours</Text>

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
            in the app before you've stepped off.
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
            The sensor picks up each sip and the app updates on its own. A soft glow
            on the bottle when it's been a while.
          </Text>
          <Section style={{ marginTop: "16px" }}>
            <Button href={link(DEVICES.hydra.url)} style={deviceButton(DEVICE_COLORS.hydra)}>
              Shop Hydra One
            </Button>
          </Section>
        </Section>
      </Section>

      <Hr style={divider} />

      {/* ── Ecosystem Benefit ── */}
      <Section style={ecosystemCard}>
        <Text style={ecosystemTitle}>More Devices, a Fuller Picture</Text>
        <Text style={ecosystemDesc}>
          Sleep, activity, body composition, water and blood pressure, side by side
          in one app. Each device you add fills in a little more.
        </Text>
      </Section>

      <Section style={ctaCenter}>
        <PrimaryButton href={link(PAGES.shop)}>
          Explore All Devices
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

// ── Ecosystem card ──

const ecosystemCard = {
  backgroundColor: "#0d2618",
  border: "1px solid #1a4d30",
  borderRadius: "12px",
  padding: "24px",
  textAlign: "center" as const,
};

const ecosystemTitle = {
  fontSize: "18px",
  fontWeight: "700" as const,
  color: "#22c55e",
  margin: "0 0 8px 0",
};

const ecosystemDesc = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#a3a3a3",
  margin: "0",
};
