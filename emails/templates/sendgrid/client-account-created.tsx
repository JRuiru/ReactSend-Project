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

/** CLIENT_ACCOUNT_CREATED: a centre made an account for this person at the counter. */
export default function ClientAccountCreatedEmail() {
  return (
    <TransactionalLayout preview="Your SeeMyHealth account is ready. Finish setting up in a couple of taps.">
      <Eyebrow>Your account is ready</Eyebrow>
      <Heading>Your Account Is Ready</Heading>
      <Greeting />
      <Body>
        {"{{#if centre_name}}"}{field("centre_name")} has set up{"{{else}}"}We've set up{"{{/if}}"} a
        SeeMyHealth account for you. Pick how you'd like to sign in and it's all yours.
      </Body>

      <Cta href={field("action_url")}>Finish Setting Up</Cta>

      <Body>
        Once you're in, your bookings sit right beside your sleep, meals and mood, all in one app.
      </Body>
      <Small>
        Weren't expecting this? Nothing happens until you finish setting up, so you can simply ignore
        this email.
      </Small>
      <SignOff />
    </TransactionalLayout>
  );
}
