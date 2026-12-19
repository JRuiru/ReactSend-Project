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
 * client_long_break_delete_offer: 30 days after the long-break reminders, the one offer to delete the
 * account, sent when every profile the person has is on a long break (closing the last one IS deleting
 * the account). Sent once and never repeated. Calm: a deletion is never a moment for jokes, and
 * nothing is deleted unless they choose it.
 */
export default function LongBreakDeleteOfferEmail() {
  return (
    <TransactionalLayout preview="Come back, stay on your break, or delete your account. It's up to you.">
      <Eyebrow>Your break</Eyebrow>
      <Heading>Would You Like to Keep Your Account?</Heading>
      <Greeting />
      <Body>
        Your SeeMyHealth account has been on a break for over two years, so we wanted to check in one
        last time. Everything is safe, and nothing has been deleted.
      </Body>
      <Body>
        To come back, sign in and choose Reactivate. If you've finished with SeeMyHealth, sign in and
        you can delete your account instead. You'll then have 30 days to change your mind before
        everything is deleted.
      </Body>

      <Cta href={field("action_url")}>Open SeeMyHealth</Cta>

      <Small>Rather stay on your break? That's fine too. This is the last time we'll ask.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
