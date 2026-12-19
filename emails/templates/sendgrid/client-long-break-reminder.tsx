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
 * client_long_break_reminder: the patient profile has been on a break for two years (identity's daily
 * long-break sweep, once per break). A gentle note that everything is still there; the button opens the
 * app, whose welcome back brings the profile back. No pressure: staying on the break is fine.
 */
export default function LongBreakReminderEmail() {
  return (
    <TransactionalLayout preview="Your SeeMyHealth profile is safe and just as you left it.">
      <Eyebrow>Your break</Eyebrow>
      <Heading>Your Profile Is Still Here</Heading>
      <Greeting />
      <Body>
        It's been two years since you took a break from SeeMyHealth, so we thought we'd say hello.
        Everything is just as you left it: your history, your groups and your connections.
      </Body>
      <Body>Whenever you're ready, sign in and choose Reactivate to pick up where you left off.</Body>

      <Cta href={field("action_url")}>Open SeeMyHealth</Cta>

      <Small>Happy on your break? There's nothing you need to do. We'll keep everything safe.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
