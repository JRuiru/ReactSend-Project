import { Button, Column, Row, Section, Text } from "@react-email/components";
import * as React from "react";
import { EmailLayout } from "../../components/EmailLayout";
import { Body, DetailCard, Eyebrow, Heading, Small, field } from "../../components/Transactional";

/**
 * Team-internal: sent by the website's contact form (seemyhealth-site/workers/bff,
 * `sendSalesNotification`) to the sales inbox. No marketing.
 *
 * The worker sends exactly: source ("Website" when the form gave none), company, name, email, model
 * (the enquiry type's label), message (may be blank), timestamp (Nairobi time).
 */
const replySubject = "Re:%20Your%20SeeMyHealth%20enquiry";

export default function EnquirySalesNotificationEmail() {
  return (
    <EmailLayout preview={`New enquiry from ${field("name")} at ${field("company")}`}>
      <Eyebrow>New enquiry</Eyebrow>
      <Heading>New Website Enquiry</Heading>
      <Body>
        Someone filled in the contact form. Here's who they are and what they asked about.
      </Body>

      <DetailCard
        rows={[
          ["Name", field("name")],
          ["Company", field("company")],
          ["Email", field("email")],
          ["Enquiry", field("model")],
          ["Source", field("source")],
          ["Received", field("timestamp")],
        ]}
      />

      <Text style={label}>Their message</Text>
      <Section style={messageBox}>
        <Text style={messageText}>
          {"{{#if message}}"}
          {field("message")}
          {"{{else}}"}
          They didn't leave a message.
          {"{{/if}}"}
        </Text>
      </Section>

      <Section style={actions}>
        <Row>
          <Column style={{ width: "50%", paddingRight: "6px" }}>
            <Button href={`mailto:${field("email")}?subject=${replySubject}`} style={replyButton}>
              Reply
            </Button>
          </Column>
          <Column style={{ width: "50%", paddingLeft: "6px" }}>
            <Button
              href={`mailto:${field("email")}?subject=${replySubject}&cc=sales@seemyhealth.ai`}
              style={ccButton}
            >
              Reply and CC Sales
            </Button>
          </Column>
        </Row>
      </Section>

      <Small>
        Aim to reply within 24 hours. This is an internal note from the seemyhealth.ai contact form,
        so reply to {field("email")} rather than to this email.
      </Small>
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
  fontSize: "15px",
  lineHeight: "24px",
  color: "#a3a3a3",
  margin: "0",
  whiteSpace: "pre-wrap" as const,
};

const actions = { margin: "0 0 20px 0" };

const buttonBase = {
  padding: "12px 0",
  borderRadius: "12px",
  fontSize: "13px",
  fontWeight: "600" as const,
  textDecoration: "none",
  display: "block",
  textAlign: "center" as const,
  width: "100%",
};

const replyButton = { ...buttonBase, backgroundColor: "#ffffff", color: "#0a0a0a" };

const ccButton = {
  ...buttonBase,
  backgroundColor: "#1a1a1a",
  color: "#f5f5f5",
  border: "1px solid #333333",
};
