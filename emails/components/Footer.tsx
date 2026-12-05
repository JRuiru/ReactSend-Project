import { Hr, Section, Text, Link } from "@react-email/components";
import * as React from "react";
import { MarketingFooter } from "./MarketingFooter";

interface FooterProps {
  /**
   * SendGrid templates pass "{{year}}", so the year is the send's, not the deploy's. "" leaves the
   * year out, for a template whose sender sends no `year` (the backend's feedback emails).
   */
  year?: string;
  /** SendGrid templates pass "{{support_email}}" for a line saying where to ask. */
  supportEmail?: string;
  /** A marketing (Klaviyo) email: adds the unsubscribe and preference links and the postal address. */
  marketing?: boolean;
}

export const Footer = ({ year, supportEmail, marketing }: FooterProps = {}) => (
  <Section>
    <Hr style={hr} />
    {supportEmail && (
      <Text style={footerText}>
        Questions? We're at{" "}
        <Link href={`mailto:${supportEmail}`} style={link}>
          {supportEmail}
        </Link>
      </Text>
    )}
    <Text style={footerText}>
      &copy; {year === "" ? "" : `${year ?? new Date().getFullYear()} `}SeeMyHealth. All rights reserved.
    </Text>
    <Text style={footerText}>
      <Link href="https://seemyhealth.ai" style={link}>
        seemyhealth.ai
      </Link>
    </Text>
    {marketing && <MarketingFooter />}
  </Section>
);

const hr = {
  borderColor: "#1f1f1f",
  margin: "40px 0 16px 0",
};

const footerText = {
  fontSize: "12px",
  color: "#5e5e5e",
  margin: "4px 0",
  textAlign: "center" as const,
};

const link = {
  color: "#6b6b6b",
  textDecoration: "underline",
};
