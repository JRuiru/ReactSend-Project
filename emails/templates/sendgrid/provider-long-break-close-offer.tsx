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
 * provider_long_break_close_offer: 30 days after the long-break reminder, the one offer to close the
 * expert profile (the person has another profile still in use, so it is a close, not a delete). Sent
 * once per break and never repeated. Calm: nothing closes unless they choose it.
 */
export default function ProviderLongBreakCloseOfferEmail() {
  return (
    <TransactionalLayout preview="Come back, stay on your break, or close your expert profile. It's up to you." title="For Experts">
      <Eyebrow>Your break</Eyebrow>
      <Heading>Would You Like to Keep Your Expert Profile?</Heading>
      <Greeting />
      <Body>
        Your SeeMyHealth expert profile has been on a break for a while now, so we wanted to check in
        one last time. It's safe, and nothing has been deleted.
      </Body>
      <Body>
        To come back, sign in and choose Reactivate. If you've finished with it, sign in and you can
        close your expert profile instead. You'll then have 30 days to change your mind before its
        data is deleted.
      </Body>

      <Cta href={field("action_url")}>Open SeeMyHealth</Cta>

      <Small>Rather stay on your break? That's fine too. This is the last time we'll ask.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
