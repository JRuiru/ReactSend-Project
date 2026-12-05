import { Section, Text, Img, Row, Column, Hr, Link } from "@react-email/components";
import { EmailLayout } from "../../components/EmailLayout";
import { PrimaryButton } from "../../components/PrimaryButton";
import { GetTheApp } from "../../components/CompleteYourSet";
import { hiFirstName, coupon, COUPONS, money } from "../../components/klaviyo";
import { PAGES, image, tagged } from "../../components/links";
import * as React from "react";

const tag = (url: string) => tagged(url, "klaviyo", "abandoned-cart-3");

export default function AbandonedCartLastChance() {
  return (
    <EmailLayout marketing preview="One last nudge about your cart, then we'll leave you to it." title="Last Reminder">

      <Section style={{ height: "32px" }} />

      <Img
        src={image("ring-gold-shh-portrait")}
        width="480"
        height="600"
        alt="Ring One in Aurora Gold, worn on a finger"
        style={styles.heroImage}
      />

      <Section style={{ height: "24px" }} />

      <Text style={styles.heading}>Your Cart Is Still Here</Text>
      <Text style={styles.subtext}>
        {hiFirstName()} this is our last reminder about your cart. After this we&rsquo;ll leave you to it.
      </Text>

      <Section style={{ height: "16px" }} />

      {/* First order only: people who have never ordered get the welcome offer. */}
      <Text style={styles.klaviyoBlock}>{"{% if person|lookup:'Number of Orders'|default:0 == 0 %}"}</Text>

      <Section style={styles.discountCard}>
        <Text style={styles.discountLabel}>For Your First Order</Text>
        <Text style={styles.discountAmount}>10% Off</Text>
        <Text style={styles.discountDesc}>Use this code at checkout. It&rsquo;s yours alone.</Text>
        <Section style={styles.couponBox}>
          <Text style={styles.couponCode}>{coupon(COUPONS.welcome)}</Text>
        </Section>
        <Text style={styles.discountNote}>One use only.</Text>
      </Section>

      <Section style={{ height: "16px" }} />

      <Text style={styles.klaviyoBlock}>{"{% endif %}"}</Text>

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

      <Section style={{ height: "24px" }} />

      <Section style={styles.card}>
        <Section style={{ padding: "20px 24px" }}>
          <Text style={styles.cardLabel}>Good to Know</Text>
          <Text style={styles.noteText}>
            Free shipping on qualifying orders and 30-day returns (
            <Link href={tag(PAGES.shipping)} style={styles.link}>
              shipping and returns
            </Link>
            ), and every device has a 1-year limited warranty (
            <Link href={tag(PAGES.warranty)} style={styles.link}>
              warranty details
            </Link>
            ).
          </Text>
        </Section>
      </Section>

      <Text style={styles.footerNote}>Already ordered? Then you can ignore this one.</Text>

      <GetTheApp source="klaviyo" />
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
  discountCard: {
    backgroundColor: "#0d2618",
    border: "1px solid #1a4d30",
    borderRadius: "12px",
    padding: "24px",
    textAlign: "center" as const,
  },
  discountLabel: {
    margin: "0 0 4px 0",
    fontSize: "11px",
    fontWeight: "600" as const,
    color: "#22c55e",
    letterSpacing: "2px",
    textTransform: "uppercase" as const,
  },
  discountAmount: { margin: "0 0 8px 0", fontSize: "36px", fontWeight: "700" as const, color: "#22c55e" },
  discountDesc: { margin: "0 0 16px 0", fontSize: "14px", lineHeight: "22px", color: "#a3a3a3" },
  couponBox: {
    backgroundColor: "#0a0a0a",
    border: "1px dashed #22c55e",
    borderRadius: "8px",
    padding: "12px 24px",
    display: "inline-block" as const,
    margin: "0 0 12px 0",
  },
  couponCode: {
    margin: "0",
    fontSize: "22px",
    fontWeight: "700" as const,
    color: "#f5f5f5",
    letterSpacing: "4px",
    fontFamily: "monospace",
  },
  discountNote: { margin: "0", fontSize: "12px", color: "#6b6b6b" },
  card: { backgroundColor: "#141414", border: "1px solid #1a1a1a", borderRadius: "12px", overflow: "hidden" as const },
  cardHeader: { padding: "20px 24px 16px" },
  cardLabel: {
    margin: "0 0 8px 0",
    fontSize: "11px",
    fontWeight: "600" as const,
    color: "#5e5e5e",
    letterSpacing: "3px",
    textTransform: "uppercase" as const,
  },
  cardDivider: { borderColor: "#1a1a1a", margin: "0" },
  noteText: { margin: "0", fontSize: "14px", lineHeight: "22px", color: "#8a8a8a" },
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
