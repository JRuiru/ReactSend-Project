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
 * provider_break_started: the expert profile went on a break (accountdeletion, as it began): hidden from search and
 * booking, away in every practice. The button opens the Provider app, whose welcome back brings it back.
 */
export default function ProviderBreakStartedEmail() {
  return (
    <TransactionalLayout preview="Your SeeMyHealth expert profile is on a break. Nothing has been deleted." title="For Experts">
      <Eyebrow>Your break</Eyebrow>
      <Heading>Your Expert Profile Is on a Break</Heading>
      <Greeting />
      <Body>
        Your expert profile is now on a break. It's hidden from search and booking and shown as
        away in your practices, and nothing has been deleted.
      </Body>
      <Body>
        Whenever you're ready, sign in to the Provider app and choose Reactivate to be bookable
        again.
      </Body>

      <Cta href={field("action_url")}>Open SeeMyHealth</Cta>

      <Small>Your SeeMyHealth app carries on as normal, if you use it too.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
