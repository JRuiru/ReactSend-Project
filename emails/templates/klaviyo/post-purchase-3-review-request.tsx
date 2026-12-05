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
import { CompleteYourSet } from "../../components/CompleteYourSet";
import { hiFirstName } from "../../components/klaviyo";
import { PAGES, image, tagged } from "../../components/links";

const IMAGES = {
  hero: image("ring-man-smiling-lifestyle"),
};

export default function PostPurchaseReviewRequest() {
  return (
    <EmailLayout marketing preview="How are you getting on with your SeeMyHealth devices? We'd love to hear." title="Leave a Review">

      {/* ── Hero ── */}
      <Section style={heroSection}>
        <Img src={IMAGES.hero} width="480" height="600" alt="A man smiling, wearing Ring One" style={img} />
      </Section>

      {/* ── Greeting ── */}
      <Text style={heroTagline}>Your feedback</Text>
      <Text style={heading}>How&rsquo;s It Going?</Text>
      <Text style={paragraph}>
        {hiFirstName()} you&rsquo;ve had your devices for a couple of weeks now. We&rsquo;d love to hear how
        you&rsquo;re getting on, and your review helps other people choose.
      </Text>

      {/* ── Review CTA Card ── */}
      <Section style={reviewCard}>
        <Text style={reviewTitle}>Leave a Review</Text>
        <Text style={reviewDesc}>
          It only takes a minute. Tell us what you like, what could be better and how it fits into your day.
        </Text>
        <PrimaryButton href={tagged(PAGES.reviews, "klaviyo", "post-purchase-3")}>
          Write a Review
        </PrimaryButton>
      </Section>

      <Hr style={divider} />

      {/* ── Help card ── */}
      <Section style={helpCard}>
        <Text style={helpTitle}>Something Not Right?</Text>
        <Text style={helpDesc}>
          If something isn&rsquo;t working, tell us first and we&rsquo;ll help put it right.
        </Text>
        <Section style={{ textAlign: "center" as const, marginTop: "12px" }}>
          <Button href={PAGES.support} style={helpButton}>
            Contact Support
          </Button>
        </Section>
      </Section>

      <CompleteYourSet source="klaviyo" />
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

const heroSection = { position: "relative" as const, borderRadius: "12px", overflow: "hidden" as const, marginBottom: "32px" };

const heroTagline = { fontSize: "11px", fontWeight: "600" as const, color: "#F97316", letterSpacing: "3px", textTransform: "uppercase" as const, margin: "0 0 4px 0" };

const heading = { fontSize: "26px", fontWeight: "700" as const, color: "#f5f5f5", margin: "0 0 12px 0" };
const paragraph = { fontSize: "16px", lineHeight: "26px", color: "#a3a3a3", margin: "0 0 8px 0" };
const divider = { borderColor: "#1a1a1a", margin: "36px 0" };

const reviewCard = { backgroundColor: "#141414", border: "1px solid #F97316", borderRadius: "12px", padding: "32px 24px", textAlign: "center" as const, marginTop: "24px" };

const reviewTitle = { margin: "0 0 8px 0", fontSize: "22px", fontWeight: "700" as const, color: "#f5f5f5" };
const reviewDesc = { margin: "0 0 20px 0", fontSize: "15px", lineHeight: "24px", color: "#a3a3a3" };

const helpCard = { backgroundColor: "#141414", border: "1px solid #1a3a5c", borderRadius: "12px", padding: "24px", textAlign: "center" as const };
const helpTitle = { margin: "0 0 8px 0", fontSize: "18px", fontWeight: "700" as const, color: "#f5f5f5" };
const helpDesc = { margin: "0", fontSize: "14px", lineHeight: "22px", color: "#8a8a8a" };
const helpButton = { backgroundColor: "#222222", color: "#f5f5f5", padding: "10px 24px", borderRadius: "50px", fontSize: "12px", fontWeight: "600" as const, textDecoration: "none", display: "inline-block", letterSpacing: "0.5px", textTransform: "uppercase" as const, border: "1px solid #333333" };
