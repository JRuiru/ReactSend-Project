import * as React from "react";
import {
  Body,
  Eyebrow,
  Greeting,
  Heading,
  SignOff,
  Small,
  TransactionalLayout,
} from "../../components/Transactional";

/**
 * CLIENT_ACCOUNT_DATA_DELETED: sent at the purge, when the account and everything in it is gone. No link, and the
 * greeting has no name (the account no longer exists). Calm: this is a deletion, not a moment for jokes.
 */
export default function AccountDataDeletedEmail() {
  return (
    <TransactionalLayout preview="Your SeeMyHealth account and everything in it has been deleted.">
      <Eyebrow>Account deleted</Eyebrow>
      <Heading>Your Account Is Deleted</Heading>
      <Greeting />
      <Body>
        As you asked, we've permanently deleted your SeeMyHealth account and everything in it: your
        profile, health data, journal and history. There's nothing more you need to do.
      </Body>
      <Body>
        A few records we're required to keep, such as payments you made to a centre, are held without
        your name or contact details.
      </Body>
      <Body>
        Had a subscription through the App Store or Google Play? They manage it, so do check it's
        cancelled there too.
      </Body>
      <Small>You're always welcome back. A new account takes a minute whenever you'd like one.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
