import { Section, Text, Img, Row, Column, Hr } from "@react-email/components";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";
import { CompleteYourSet } from "../../components/CompleteYourSet";
import { hiFirstName, money } from "../../components/klaviyo";
import * as React from "react";

export default function AbandonedCartReminder() {
  return (
    <EmailLayout marketing preview="Your cart is saved and ready whenever you are." title="Your Cart">

      <Section style={{ height: "32px" }} />

      <Section style={{ textAlign: "center", paddingBottom: "24px" }}>
        <Section style={styles.badge}>
          <Text style={styles.badgeText}>Cart Saved</Text>
        </Section>
      </Section>

      <Text style={styles.heading}>You Left Something Behind</Text>
      <Text style={styles.subtext}>
        {hiFirstName()} everything you picked is still in your cart. Pick up where you left off whenever you&rsquo;re ready.
      </Text>

      <Section style={{ height: "16px" }} />

      {/* Cart items: Klaviyo loops over the checkout's line items */}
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

        <Hr style={styles.cardDivider} />
        <Section style={{ padding: "16px 24px 20px" }}>
          <Row>
            <Column>
              <Text style={styles.totalLabel}>Estimated Total</Text>
            </Column>
            <Column>
              <Text style={styles.totalValue}>{money("event.extra.total_price")}</Text>
            </Column>
          </Row>
        </Section>
      </Section>

      <Section style={{ height: "24px" }} />

      <Section style={{ textAlign: "center" }}>
        <PrimaryButton href="{{ event.extra.checkout_url }}">Complete Your Order</PrimaryButton>
      </Section>

      <Text style={styles.footerNote}>Already ordered? Then you can ignore this one.</Text>

      <CompleteYourSet source="klaviyo" />
    </EmailLayout>
  );
}

const styles = {
  badge: {
    backgroundColor: "#0c1a2e",
    border: "1px solid #1a3a5c",
    borderRadius: "50px",
    padding: "8px 20px",
    display: "inline-block" as const,
  },
  badgeText: { margin: "0", fontSize: "13px", fontWeight: "600" as const, color: "#3B82F6", letterSpacing: "0.5px" },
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
  totalLabel: { margin: "0", fontSize: "16px", fontWeight: "700" as const, color: "#f5f5f5" },
  totalValue: { margin: "0", fontSize: "16px", fontWeight: "700" as const, color: "#f5f5f5", textAlign: "right" as const },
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
