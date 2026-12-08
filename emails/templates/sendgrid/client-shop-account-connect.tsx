import * as React from "react";
import {
  Body,
  Cta,
  Eyebrow,
  Greeting,
  Heading,
  SignOff,
  Small,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/**
 * CLIENT_SHOP_ACCOUNT_CONNECT: a day after sign-up, for an account behind Apple's Hide My Email, which
 * no store email can ever match. The button is a single-use connect link (seven days), where the
 * person signs in to the shop with the email they actually use.
 */
export default function ShopAccountConnectEmail() {
  return (
    <TransactionalLayout preview="Connect your SeeMyHealth shop account to the app in one tap.">
      <Eyebrow>Your shop account</Eyebrow>
      <Heading>Connect Your Shop Account</Heading>
      <Greeting />
      <Body>
        You signed in with Apple and kept your email private, so we can't tell which shop account is
        yours. Tap below, sign in to the shop with the email you use there, and we'll connect the two.
      </Body>

      <Cta href={field("action_url")}>Connect My Shop Account</Cta>

      <Body>Once they're connected, your orders, devices and Premium discounts live in one place.</Body>
      <Small>
        This link works once and lasts seven days. Missed it? Connect any time from the app, in
        Account, Shop Account.
      </Small>

      <SignOff />
    </TransactionalLayout>
  );
}
