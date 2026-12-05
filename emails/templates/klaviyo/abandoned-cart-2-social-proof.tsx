import { Section, Text, Img, Row, Column, Hr, Link } from "@react-email/components";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";
import { SecondaryButton } from "../../components/SecondaryButton";
import { hiFirstName, money } from "../../components/klaviyo";
import { PAGES, image, tagged } from "../../components/links";
import * as React from "react";

const tag = (url: string) => tagged(url, "klaviyo", "abandoned-cart-2");

const GOOD_TO_KNOW: { title: string; text: string; link?: string; linkText?: string }[] = [
  { title: "One App, Every Device", text: "Readings from each device land side by side in the SeeMyHealth app." },
  { title: "Free Shipping on Qualifying Orders", text: "See what qualifies where you are.", link: PAGES.shipping, linkText: "Shipping details" },
  { title: "30-Day Returns", text: "Changed your mind? You have 30 days from delivery.", link: PAGES.shipping, linkText: "How returns work" },
  { title: "1-Year Limited Warranty", text: "Every device is covered for a year from purchase.", link: PAGES.warranty, linkText: "Warranty details" },
];

export default function AbandonedCartSocialProof() {
  return (
    <EmailLayout marketing preview="Your cart is still saved. Here's what comes with every order." title="Still Thinking?">

      <Section style={{ height: "32px" }} />

      <Img
        src={image("lifestyle-sun-portrait")}
        width="480"
        height="480"
        alt="Someone enjoying the morning sun"
        style={styles.heroImage}
      />

      <Section style={{ height: "24px" }} />

      <Text style={styles.heading}>Still Thinking It Over?</Text>
      <Text style={styles.subtext}>
        {hiFirstName()} your cart is still saved. Here&rsquo;s what comes with every order, so you can decide in your own time.
      </Text>

      <Section style={{ height: "24px" }} />

      <Section style={styles.card}>
        <Section style={styles.cardHeader}>
          <Text style={styles.cardLabel}>Good to Know</Text>
        </Section>
        <Hr style={styles.cardDivider} />
        <Section style={{ padding: "20px 24px 8px" }}>
          {GOOD_TO_KNOW.map((item) => (
            <Row key={item.title} style={{ marginBottom: "12px" }}>
              <Column style={{ width: "24px", verticalAlign: "top" }}>
                <Text style={styles.checkmark}>&#10003;</Text>
              </Column>
              <Column style={{ verticalAlign: "top", paddingLeft: "8px" }}>
                <Text style={styles.benefitTitle}>{item.title}</Text>
                <Text style={styles.benefitText}>
                  {item.text}
                  {item.link && (
                    <>
                      {" "}
                      <Link href={tag(item.link)} style={styles.link}>
                        {item.linkText}
                      </Link>
                    </>
                  )}
                </Text>
              </Column>
            </Row>
          ))}
        </Section>
      </Section>

      <Section style={{ height: "24px" }} />

      {/* Cart recap: Klaviyo loops over the checkout's line items */}
      <Section style={styles.card}>
        <Section style={styles.cardHeader}>
          <Text style={styles.cardLabel}>Your Cart</Text>
        </Section>
        <Hr style={styles.cardDivider} />

        <Text style={styles.klaviyoBlock}>{"{% for item in event.extra.line_items %}"}</Text>
        <Section style={{ padding: "16px 24px" }}>
          <Row>
            <Column style={{ width: "80px", verticalAlign: "top" }}>
              <Img
                src={"{{ item.product.image_url }}"}
                width="80"
                height="80"
                loading="lazy"
                alt={"{{ item.product.title }}"}
                style={styles.productImage}
              />
            </Column>
            <Column style={{ verticalAlign: "top", paddingLeft: "16px" }}>
              <Text style={styles.productName}>{"{{ item.product.title }}"}</Text>
              <Text style={styles.productVariant}>{"{{ item.product.variant }}"}</Text>
              <Text style={styles.productQty}>{"Qty: {{ item.quantity }}"}</Text>
            </Column>
            <Column style={{ verticalAlign: "top", textAlign: "right" }}>
              <Text style={styles.productPrice}>{money("item.row_total")}</Text>
            </Column>
          </Row>
        </Section>
        <Text style={styles.klaviyoBlock}>{"{% if not forloop.last %}"}</Text>
        <Hr style={{ borderColor: "#171717", margin: "0 24px", width: "auto" }} />
        <Text style={styles.klaviyoBlock}>{"{% endif %}"}</Text>
        <Text style={styles.klaviyoBlock}>{"{% endfor %}"}</Text>
      </Section>

      <Section style={{ height: "24px" }} />

      <Section style={{ textAlign: "center" }}>
        <PrimaryButton href="{{ event.extra.checkout_url }}">Return to Your Cart</PrimaryButton>
      </Section>

      <Section style={{ height: "8px" }} />

      <Section style={{ textAlign: "center" }}>
        <SecondaryButton href={tag(PAGES.shop)}>Continue Shopping</SecondaryButton>
      </Section>

      <Text style={styles.footerNote}>Already ordered? Then you can ignore this one.</Text>
    </EmailLayout>
  );
}

const styles = {
  heroImage: {
    display: "block" as const,
    width: "100%",
    height: "auto",
    borderRadius: "12px",
    backgroundColor: "#141414",
  },
  heading: { fontSize: "26px", fontWeight: "700" as const, color: "#f5f5f5", margin: "0 0 12px 0" },
  subtext: { fontSize: "16px", lineHeight: "26px", color: "#a3a3a3", margin: "0 0 8px 0" },
  card: { backgroundColor: "#141414", border: "1px solid #1a1a1a", borderRadius: "12px", overflow: "hidden" as const },
  cardHeader: { padding: "20px 24px 16px" },
  cardLabel: {
    margin: "0",
    fontSize: "11px",
    fontWeight: "600" as const,
    color: "#5e5e5e",
    letterSpacing: "3px",
    textTransform: "uppercase" as const,
  },
  cardDivider: { borderColor: "#1a1a1a", margin: "0" },
  checkmark: { margin: "0", fontSize: "14px", color: "#22c55e", fontWeight: "700" as const },
  benefitTitle: { margin: "0 0 2px 0", fontSize: "14px", fontWeight: "600" as const, color: "#f5f5f5", lineHeight: "22px" },
  benefitText: { margin: "0", fontSize: "14px", lineHeight: "22px", color: "#8a8a8a" },
  link: { color: "#d4d4d4", textDecoration: "underline" },
  productImage: {
    borderRadius: "8px",
    display: "block" as const,
    objectFit: "cover" as const,
    backgroundColor: "#1f1f1f",
  },
  productName: { margin: "0 0 4px 0", fontSize: "15px", fontWeight: "600" as const, color: "#f5f5f5" },
  productVariant: { margin: "0 0 4px 0", fontSize: "13px", color: "#6b6b6b" },
  productQty: { margin: "0", fontSize: "13px", color: "#6b6b6b" },
  productPrice: { margin: "0", fontSize: "15px", fontWeight: "600" as const, color: "#f5f5f5", textAlign: "right" as const },
  klaviyoBlock: {
    margin: "0",
    fontSize: "0px",
    lineHeight: "0px",
    color: "transparent",
    maxHeight: "0px",
    overflow: "hidden" as const,
  },
  footerNote: { fontSize: "13px", color: "#525252", textAlign: "center" as const, margin: "16px 0 0 0", lineHeight: "20px" },
};
