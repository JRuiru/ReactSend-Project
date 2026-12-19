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
 * provider_long_break_delete_offer: the delete offer for somebody whose only profile left is their
 * expert profile, on a long break (closing it IS deleting the account), so the button opens the
 * Provider app. Sent once and never repeated. Calm: nothing is deleted unless they choose it.
 */
export default function ProviderLongBreakDeleteOfferEmail() {
  return (
    <TransactionalLayout preview="Come back, stay on your break, or delete your account. It's up to you." title="For Experts">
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
