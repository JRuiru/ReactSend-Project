import * as React from "react";
import {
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

/**
 * CLIENT_SHOP_ACCOUNT_READY: a day after sign-up, the app account has been joined to a store account
 * with the same verified email. Says which email to sign in with on the website. No marketing: the
 * store account was created with marketing consent off.
 */
export default function ShopAccountReadyEmail() {
  return (
    <TransactionalLayout preview="Your SeeMyHealth shop account is ready, and joined to your app.">
      <Eyebrow>Your shop account</Eyebrow>
      <Heading>Your Shop Account Is Ready</Heading>
      <Greeting />
      <Body>
        We've set up your SeeMyHealth shop account and joined it to the app, so your orders, devices
        and Premium discounts all live in one place. Have a look whenever you like.
      </Body>

      <DetailCard rows={[["Sign in with", field("shop_email")]]} />

      <Cta href={field("action_url")}>Visit Your Shop Account</Cta>

      <Small>
        No password needed: the shop sends a sign-in code to this address. We won't send you
        marketing unless you ask for it.
      </Small>

      <SignOff />
    </TransactionalLayout>
  );
}
