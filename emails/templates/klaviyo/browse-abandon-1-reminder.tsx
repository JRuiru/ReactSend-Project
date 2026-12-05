import { Text, Section, Img, Row, Column, Hr, Link } from "@react-email/components";
import * as React from "react";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";
import { SecondaryButton } from "../../components/SecondaryButton";
import { firstName, money } from "../../components/klaviyo";
import { PAGES, image, tagged } from "../../components/links";

const tag = (url: string) => tagged(url, "klaviyo", "browse-abandon-1");

const GOOD_TO_KNOW: { title: string; text: string; link?: string; linkText?: string }[] = [
  { title: "Free Shipping on Qualifying Orders", text: "See what qualifies where you are.", link: PAGES.shipping, linkText: "Shipping details" },
  { title: "30-Day Returns", text: "Changed your mind? You have 30 days from delivery.", link: PAGES.shipping, linkText: "How returns work" },
  { title: "1-Year Limited Warranty", text: "Every device is covered for a year from purchase.", link: PAGES.warranty, linkText: "Warranty details" },
  { title: "Quick to Set Up", text: "Unbox it, pair it with the SeeMyHealth app and you're away." },
];

export default function BrowseAbandonReminder() {
  return (
    <EmailLayout marketing preview="Still curious? The device you were looking at is one tap away.">

      <Img
        src={image("fitness-sprint-motion")}
        width="480"
        height="270"
        alt="A runner mid-sprint"
        style={heroImage}
      />

      <Section style={greetingSection}>
        <Text style={heading}>Take Another Look</Text>
        <Text style={paragraph}>
          Hi {firstName()}, you were having a look at one of our devices. Here it is again, whenever you&rsquo;re ready.
        </Text>
      </Section>

      {/* The product they viewed, from Klaviyo's Viewed Product event */}
      <Section style={productCard}>
        <Img
          src={"{{ event.extra.ImageURL }}"}
          width="480"
          height="480"
          loading="lazy"
          alt={"{{ event.extra.ProductName }}"}
          style={productImage}
        />
        <Section style={productBody}>
          <Text style={productCategory}>{"{{ event.extra.Categories }}"}</Text>
          <Text style={productName}>{"{{ event.extra.ProductName }}"}</Text>
          <Text style={productPrice}>{money("event.extra.Price")}</Text>
          <Section style={{ marginTop: "16px" }}>
            <PrimaryButton href="{{ event.extra.URL }}">View Product</PrimaryButton>
          </Section>
        </Section>
      </Section>

      <Hr style={divider} />

      <Text style={sectionLabel}>Good to Know</Text>

      <Section style={checklistCard}>
        {GOOD_TO_KNOW.map((item, i) => (
          <Section key={item.title} style={checklistItem}>
            <Row>
              <Column style={checkNumCol}>
                <Text style={checkNum}>{i + 1}</Text>
              </Column>
              <Column>
                <Text style={checkTitle}>{item.title}</Text>
                <Text style={checkDesc}>
                  {item.text}
                  {item.link && (
                    <>
                      {" "}
                      <Link href={tag(item.link)} style={link}>
                        {item.linkText}
                      </Link>
                    </>
                  )}
                </Text>
              </Column>
            </Row>
          </Section>
        ))}
      </Section>

      <Hr style={divider} />

      <Section style={ctaCenter}>
        <PrimaryButton href="{{ event.extra.URL }}">Take Another Look</PrimaryButton>
      </Section>
      <Section style={{ textAlign: "center" as const, marginTop: "12px" }}>
        <SecondaryButton href={tag(PAGES.shop)}>Browse All Devices</SecondaryButton>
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
  marginBottom: "32px",
};

const greetingSection = { marginBottom: "8px" };

const heading = { fontSize: "26px", fontWeight: "700" as const, color: "#f5f5f5", margin: "0 0 12px 0" };

const paragraph = { fontSize: "16px", lineHeight: "26px", color: "#a3a3a3", margin: "0 0 24px 0" };

const productCard = {
  borderRadius: "12px",
  overflow: "hidden" as const,
  marginBottom: "16px",
  border: "1px solid #1a1a1a",
  backgroundColor: "#141414",
};

const productImage = {
  width: "100%",
  height: "auto",
  display: "block" as const,
  borderRadius: "12px 12px 0 0",
  backgroundColor: "#141414",
};

const productBody = { padding: "20px 24px 24px" };

const productCategory = {
  fontSize: "10px",
  fontWeight: "700" as const,
  color: "#F97316",
  letterSpacing: "2px",
  margin: "0 0 8px 0",
  textTransform: "uppercase" as const,
};

const productName = { fontSize: "20px", fontWeight: "700" as const, color: "#f5f5f5", margin: "0 0 8px 0" };

const productPrice = { fontSize: "18px", fontWeight: "700" as const, color: "#22c55e", margin: "0" };

const divider = { borderColor: "#1a1a1a", margin: "36px 0" };

const sectionLabel = {
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#5e5e5e",
  letterSpacing: "3px",
  textTransform: "uppercase" as const,
  margin: "0 0 16px 0",
};

const checklistCard = {
  backgroundColor: "#141414",
  borderRadius: "12px",
  padding: "24px",
  border: "1px solid #1a1a1a",
};

const checklistItem = { marginBottom: "16px" };

const checkNumCol = { width: "32px", verticalAlign: "top" as const };

const checkNum = { fontSize: "16px", fontWeight: "700" as const, color: "#3a3a3a", margin: "0", lineHeight: "1" };

const checkTitle = { fontSize: "15px", fontWeight: "600" as const, color: "#f5f5f5", margin: "0 0 2px 0" };

const checkDesc = { fontSize: "13px", lineHeight: "20px", color: "#8a8a8a", margin: "0" };

const link = { color: "#d4d4d4", textDecoration: "underline" };

const ctaCenter = { textAlign: "center" as const, margin: "0" };
