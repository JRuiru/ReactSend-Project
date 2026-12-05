import * as React from "react";
import { CompleteYourSet } from "../../components/CompleteYourSet";
import {
  BigValue,
  Body,
  Cta,
  DetailCard,
  Eyebrow,
  Greeting,
  Heading,
  SignOff,
  Small,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/** CLIENT_STORE_DISCOUNT_ISSUED: a discount code for the SeeMyHealth store. The code is in the body only. */
export default function StoreDiscountIssuedEmail() {
  return (
    <TransactionalLayout preview="A store discount, just for you.">
      <Eyebrow>Store discount</Eyebrow>
      <Heading>A Discount Just for You</Heading>
      <Greeting />
      <Body>
        A little thank you for being here. Use this code at checkout in the SeeMyHealth store, or tap
        below and it's already on your cart.
      </Body>

      <BigValue>{field("discount_code")}</BigValue>

      <DetailCard
        rows={[
          ["Worth", <>{field("amount")} {field("currency")}</>],
          ["Use it by", field("expires_on")],
        ]}
      />

      <Cta href={field("action_url")}>Shop Now</Cta>

      <Small>One code, one checkout. It's yours, so keep it to yourself.</Small>
      <SignOff />

      <CompleteYourSet source="sendgrid" heading="Where to Spend It" line="A few ideas, if you're browsing. Each one adds its own part of the picture in the app." />
    </TransactionalLayout>
  );
}
