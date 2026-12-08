import { Section, Text, Link } from "@react-email/components";
import * as React from "react";
import { EmailLayout } from "../../components/EmailLayout";
import { SUPPORT_EMAIL, image } from "../../components/links";
import {
  Body,
  DetailCard,
  Eyebrow,
  Heading,
  HeroImage,
  IfField,
  SignOff,
  Small,
  field,
} from "../../components/Transactional";

/**
 * Sent by the website's contact form (seemyhealth-site/workers/bff, `sendCustomerAcknowledgment`) to
 * the person who enquired: a business enquiry from the distribution, experts or insurance pages.
 *
 * The worker sends exactly: first_name, company, model (the enquiry type's label, such as "Bulk
 * Orders"), message (may be blank). No year or support address, so the footer takes the literal
 * support address and the build's year.
 */
export default function EnquiryCustomerAcknowledgmentEmail() {
  return (
    <EmailLayout
      preview="Thanks for getting in touch. Your enquiry is with our team and we'll reply soon."
      supportEmail={SUPPORT_EMAIL}
    >
      <HeroImage
        src={image("og-ecosystem")}
        alt="The SeeMyHealth devices and app together"
        width={1366}
        height={717}
      />

      <Eyebrow>Enquiry received</Eyebrow>
      <Heading>Thanks for Getting in Touch</Heading>
      <Body>
        <IfField name="first_name">Hi {field("first_name")}, your</IfField>
        {"{{#unless first_name}}Your{{/unless}}"} enquiry is with our team. A real person will read
        it and reply to the email address you used, so keep an eye on your inbox.
      </Body>

      <DetailCard
        rows={[
          ["Company", field("company")],
          ["Enquiry", field("model")],
        ]}
      />

      <IfField name="message">
        <Text style={label}>Your message</Text>
        <Section style={messageBox}>
          <Text style={messageText}>{field("message")}</Text>
        </Section>
      </IfField>

      <Small>
        Need something sooner? Email us at{" "}
        <Link href="mailto:sales@seemyhealth.ai" style={link}>
          sales@seemyhealth.ai
        </Link>
        .
      </Small>

      <SignOff />
    </EmailLayout>
  );
}

const label = {
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#5e5e5e",
  letterSpacing: "3px",
  textTransform: "uppercase" as const,
  margin: "0 0 8px 0",
};

const messageBox = {
  backgroundColor: "#141414",
  borderRadius: "12px",
  padding: "16px 20px",
  border: "1px solid #1a1a1a",
  margin: "0 0 24px 0",
};

const messageText = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#a3a3a3",
  margin: "0",
  whiteSpace: "pre-wrap" as const,
};

const link = { color: "#a3a3a3", textDecoration: "underline" };
