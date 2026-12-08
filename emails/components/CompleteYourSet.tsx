/**
 * The marketing block that may close an email: a short "Complete your set" shelf of devices and,
 * optionally, where to get the app. It always sits BELOW the email's own content and sign-off.
 *
 * Only on emails where selling is welcome: welcome, device welcomes, order, shipping and delivery
 * confirmations, post-purchase and newsletters. NEVER on security or account emails (codes, password
 * reset, verification, deletion), payment failures, refunds or disputes, anything about health risk
 * or care, provider, team or staff emails.
 *
 * No claims: each device says what it does, in the words its seemyhealth.ai page uses.
 */
import { Column, Hr, Img, Link, Row, Section, Text } from "@react-email/components";
import * as React from "react";
import {
  APP_STORE_URL,
  DEVICES,
  type DeviceKey,
  GOOGLE_PLAY_URL,
  IMAGES,
  PAGES,
  tagged,
} from "./links";

const ORDER: DeviceKey[] = ["ring", "scale", "bp", "hydra", "hema"];

export const CompleteYourSet = ({
  source,
  exclude = [],
  devices,
  limit = 3,
  heading = "Complete Your Set",
  line = "Each device sees a different part of your day, and the app puts them side by side.",
  showApp = false,
}: {
  /** Which sender, for the shop's link tags. */
  source: "sendgrid" | "klaviyo" | "shopify";
  /** Devices to leave out (the one this email is about, say). */
  exclude?: DeviceKey[];
  /** Exactly these, in this order, instead of the default order. */
  devices?: DeviceKey[];
  /** At most this many tiles (default 3), so the block stays short. */
  limit?: number;
  heading?: string;
  line?: string;
  /** Add the "Get the app" line with both store links. */
  showApp?: boolean;
}) => {
  const shown = (devices ?? ORDER).filter((d) => !exclude.includes(d)).slice(0, limit);
  return (
    <Section style={wrap}>
      <Hr style={rule} />
      <Text style={eyebrow}>From the SeeMyHealth shop</Text>
      <Text style={title}>{heading}</Text>
      <Text style={intro}>{line}</Text>
      {shown.map((key) => {
        const d = DEVICES[key];
        const img = IMAGES[key];
        const href = tagged(d.url, source, "complete-your-set");
        return (
          <Section key={key} style={tile}>
            <Row>
              <Column style={thumbCol}>
                <Link href={href}>
                  <Img src={img.src} width="64" height="80" alt={img.alt} style={thumb} />
                </Link>
              </Column>
              <Column style={textCol}>
                <Text style={name}>{d.name}</Text>
                <Text style={desc}>{d.line}</Text>
                <Link href={href} style={more}>
                  Have a look
                </Link>
              </Column>
            </Row>
          </Section>
        );
      })}
      <Text style={shopLine}>
        <Link href={tagged(PAGES.shop, source, "complete-your-set")} style={more}>
          See the whole range
        </Link>
      </Text>
      {showApp && (
        <Text style={appLine}>
          Get the app:{" "}
          <Link href={APP_STORE_URL} style={more}>
            App Store
          </Link>{" "}
          ·{" "}
          <Link href={GOOGLE_PLAY_URL} style={more}>
            Google Play
          </Link>
        </Text>
      )}
    </Section>
  );
};

/** Just the app: for an email where devices would be out of place but the app is welcome. */
export const GetTheApp = ({ source }: { source: "sendgrid" | "klaviyo" | "shopify" }) => (
  <Section style={wrap}>
    <Hr style={rule} />
    <Img
      src={IMAGES.app.src}
      width="480"
      height="360"
      alt={IMAGES.app.alt}
      style={appImage}
    />
    <Text style={title}>Everything Lands in One App</Text>
    <Text style={intro}>
      Readings, sleep, meals and mood, side by side. Get it ready on your phone so it's there when you
      need it.
    </Text>
    <Text style={appLine}>
      <Link href={APP_STORE_URL} style={more}>
        App Store
      </Link>{" "}
      ·{" "}
      <Link href={GOOGLE_PLAY_URL} style={more}>
        Google Play
      </Link>{" "}
      ·{" "}
      <Link href={tagged(PAGES.app, source, "get-the-app")} style={more}>
        About the app
      </Link>
    </Text>
  </Section>
);

// The dark palette every template uses; text is light on #0a0a0a/#141414, photos carry their own
// background, so nothing here relies on a client's dark-mode inversion.
const wrap = { marginTop: "8px" };
const rule = { borderColor: "#1f1f1f", margin: "36px 0 24px 0" };
const eyebrow = {
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#5e5e5e",
  letterSpacing: "3px",
  textTransform: "uppercase" as const,
  margin: "0 0 6px 0",
};
const title = { fontSize: "18px", fontWeight: "700" as const, color: "#f5f5f5", margin: "0 0 6px 0", lineHeight: "26px" };
const intro = { fontSize: "14px", color: "#8a8a8a", lineHeight: "22px", margin: "0 0 16px 0" };
const tile = {
  backgroundColor: "#141414",
  border: "1px solid #1a1a1a",
  borderRadius: "12px",
  padding: "12px",
  marginBottom: "10px",
};
const thumbCol = { width: "76px", verticalAlign: "top" as const };
const thumb = { borderRadius: "8px", display: "block" as const, backgroundColor: "#1f1f1f" };
const textCol = { verticalAlign: "top" as const, paddingLeft: "4px" };
const name = { fontSize: "15px", fontWeight: "600" as const, color: "#f5f5f5", margin: "0 0 2px 0", lineHeight: "22px" };
const desc = { fontSize: "13px", color: "#8a8a8a", lineHeight: "19px", margin: "0 0 6px 0" };
const more = { fontSize: "13px", color: "#d4d4d4", textDecoration: "underline" };
const shopLine = { fontSize: "13px", margin: "6px 0 0 0", textAlign: "center" as const };
const appLine = { fontSize: "13px", color: "#8a8a8a", margin: "14px 0 0 0", textAlign: "center" as const };
const appImage = { width: "100%", height: "auto", borderRadius: "12px", display: "block" as const, margin: "0 0 16px 0" };
