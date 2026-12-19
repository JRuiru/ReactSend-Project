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
 * provider_long_break_reminder: the expert profile has been on a break for two years (identity's daily
 * long-break sweep, once per break). Everything is still there; the button opens the Provider app,
 * whose welcome back brings the profile back. No pressure: staying on the break is fine.
 */
export default function ProviderLongBreakReminderEmail() {
  return (
    <TransactionalLayout preview="Your SeeMyHealth expert profile is safe and just as you left it." title="For Experts">
      <Eyebrow>Your break</Eyebrow>
      <Heading>Your Expert Profile Is Still Here</Heading>
      <Greeting />
      <Body>
        It's been two years since your expert profile went on a break, so we thought we'd say hello.
        It's just as you left it, still hidden from search and booking until you're back.
      </Body>
      <Body>Whenever you're ready, sign in and choose Reactivate to pick up where you left off.</Body>

      <Cta href={field("action_url")}>Open SeeMyHealth</Cta>

      <Small>Happy on your break? There's nothing you need to do. We'll keep everything safe.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
