/**
 * What every marketing (Klaviyo) email ends with: why the person is getting it, the unsubscribe and
 * preference links, and the company's postal address. Required for marketing email; never on a
 * transactional (SendGrid) email, which the person cannot opt out of.
 */
import { Link, Section, Text } from "@react-email/components";
import * as React from "react";
import {
  MANAGE_PREFERENCES_URL,
  ORGANIZATION_ADDRESS,
  ORGANIZATION_NAME,
  UNSUBSCRIBE_URL,
} from "./klaviyo";

export const MarketingFooter = ({
  reason = "You're getting this because you signed up for news from SeeMyHealth or shopped with us.",
}: {
  reason?: string;
}) => (
  <Section style={wrap}>
    <Text style={text}>{reason}</Text>
    <Text style={text}>
      <Link href={UNSUBSCRIBE_URL} style={link}>
        Unsubscribe
      </Link>{" "}
      ·{" "}
      <Link href={MANAGE_PREFERENCES_URL} style={link}>
        Email preferences
      </Link>
    </Text>
    <Text style={text}>
      {ORGANIZATION_NAME}, {ORGANIZATION_ADDRESS}
    </Text>
  </Section>
);

const wrap = { marginTop: "8px" };
const text = { fontSize: "12px", color: "#5e5e5e", margin: "4px 0", textAlign: "center" as const, lineHeight: "18px" };
const link = { color: "#8a8a8a", textDecoration: "underline" };
