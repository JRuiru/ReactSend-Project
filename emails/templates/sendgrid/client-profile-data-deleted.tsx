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
 * client_profile_data_deleted: the patient profile's data is deleted while the person's expert profile stays (the twin of
 * client_account_data_deleted, which goes only when the whole account has gone). No button: the
 * profile has gone. Calm: this is a deletion.
 */
export default function ProfileDataDeletedEmail() {
  return (
    <TransactionalLayout preview="Your SeeMyHealth profile's data has been deleted.">
      <Eyebrow>Profile deleted</Eyebrow>
      <Heading>Your Profile's Data Is Deleted</Heading>
      <Greeting />
      <Body>
        As you asked, we've permanently deleted your SeeMyHealth profile's data: your health
        data, journal and history.
      </Body>
      <Body>
        A few records we're required to keep, such as payments you made to a centre, are kept as
        that centre's record.
      </Body>
      <Small>Your sign-in stays, for your expert profile in the Provider app.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
