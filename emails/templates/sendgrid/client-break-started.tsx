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
 * client_break_started: the patient profile went on a break (accountdeletion, as it began). How to come back; nothing
 * was deleted. The button opens the app, whose welcome back brings the profile back.
 */
export default function BreakStartedEmail() {
  return (
    <TransactionalLayout preview="Your SeeMyHealth profile is on a break. Nothing has been deleted.">
      <Eyebrow>Your break</Eyebrow>
      <Heading>Your Profile Is on a Break</Heading>
      <Greeting />
      <Body>
        Your SeeMyHealth profile is now on a break. It's hidden and paused, and nothing has been
        deleted.
      </Body>
      <Body>
        Whenever you're ready, sign in and choose Reactivate. Your groups, family sharing and
        health data sync come back just as they were.
      </Body>

      <Cta href={field("action_url")}>Open SeeMyHealth</Cta>

      <Small>Had a subscription through the App Store or Google Play? They keep billing during a break, so do
        check there if you'd like to pause it.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
