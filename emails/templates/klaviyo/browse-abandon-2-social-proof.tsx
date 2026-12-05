import { Text, Section, Img, Row, Column, Hr, Link } from "@react-email/components";
import * as React from "react";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";
import { GetTheApp } from "../../components/CompleteYourSet";
import { firstName, money } from "../../components/klaviyo";
import { PAGES, image, tagged } from "../../components/links";

const tag = (url: string) => tagged(url, "klaviyo", "browse-abandon-2");

const WHY: { title: string; text: string; link?: string; linkText?: string }[] = [
  { title: "Everything in One App", text: "Sleep, readings, meals and mood land side by side, so you see how they connect." },
  { title: "Yours to Share, or Not", text: "Share your history with your expert or anyone you choose, and switch them off whenever you like." },
  { title: "Room for the Whole House", text: "Family profiles stay private, so everyone's readings stay their own." },
  { title: "30-Day Returns", text: "Changed your mind? You have 30 days from delivery.", link: PAGES.shipping, linkText: "How returns work" },
];

export default function BrowseAbandonSocialProof() {
  return (
    <EmailLayout marketing preview="Still on your mind? Here's how it fits into your day.">

      <Img
        src={image("lifestyle-celebration-toast")}
        width="480"
        height="480"
        alt="Friends raising a glass together"
        style={heroImage}
      />

      <Section style={greetingSection}>
        <Text style={heading}>Still on Your Mind?</Text>
        <Text style={paragraph}>
          Hi {firstName()}, the {"{{ event.extra.ProductName }}"} is still here. Here&rsquo;s how it fits in with the rest of SeeMyHealth.
        </Text>
      </Section>

      {/* The product they viewed, from Klaviyo's Viewed Product event */}
      <Section style={productCard}>
        <Row>
          <Column style={productImageCol}>
            <Img
              src={"{{ event.extra.ImageURL }}"}
              width="120"
              height="120"
              loading="lazy"
              alt={"{{ event.extra.ProductName }}"}
              style={productThumb}
            />
          </Column>
          <Column style={productInfoCol}>
            <Text style={productName}>{"{{ event.extra.ProductName }}"}</Text>
            <Text style={productPrice}>{money("event.extra.Price")}</Text>
            <Link href="{{ event.extra.URL }}" style={link}>
              View product
            </Link>
          </Column>
        </Row>
      </Section>

      <Hr style={divider} />

      <Text style={sectionLabel}>Why SeeMyHealth</Text>

      <Section style={whyCard}>
        {WHY.map((item) => (
          <Row key={item.title} style={{ marginBottom: "14px" }}>
            <Column style={{ width: "24px", verticalAlign: "top" }}>
              <Text style={checkmark}>&#10003;</Text>
            </Column>
            <Column style={{ verticalAlign: "top", paddingLeft: "8px" }}>
              <Text style={whyTitle}>{item.title}</Text>
              <Text style={whyText}>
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
        ))}
      </Section>

      <Hr style={divider} />

      <Section style={ctaCenter}>
        <PrimaryButton href="{{ event.extra.URL }}">Take Another Look</PrimaryButton>
      </Section>

      <GetTheApp source="klaviyo" />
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
  backgroundColor: "#141414",
  borderRadius: "12px",
  padding: "16px",
  border: "1px solid #1a1a1a",
};

const productImageCol = { width: "136px", verticalAlign: "top" as const };

const productThumb = {
  borderRadius: "8px",
  display: "block" as const,
  backgroundColor: "#1f1f1f",
  objectFit: "cover" as const,
};

const productInfoCol = { verticalAlign: "middle" as const, paddingLeft: "8px" };

const productName = { fontSize: "17px", fontWeight: "700" as const, color: "#f5f5f5", margin: "0 0 4px 0" };

const productPrice = { fontSize: "16px", fontWeight: "700" as const, color: "#22c55e", margin: "0 0 8px 0" };

const divider = { borderColor: "#1a1a1a", margin: "36px 0" };

const sectionLabel = {
  fontSize: "11px",
  fontWeight: "600" as const,
  color: "#5e5e5e",
  letterSpacing: "3px",
  textTransform: "uppercase" as const,
  margin: "0 0 16px 0",
};

const whyCard = {
  backgroundColor: "#141414",
  borderRadius: "12px",
  padding: "20px 24px 8px",
  border: "1px solid #1a1a1a",
};

const checkmark = { margin: "0", fontSize: "14px", color: "#22c55e", fontWeight: "700" as const };

const whyTitle = { margin: "0 0 2px 0", fontSize: "14px", fontWeight: "600" as const, color: "#f5f5f5", lineHeight: "22px" };

const whyText = { margin: "0", fontSize: "14px", lineHeight: "22px", color: "#8a8a8a" };

const link = { fontSize: "13px", color: "#d4d4d4", textDecoration: "underline" };

const ctaCenter = { textAlign: "center" as const, margin: "0" };
