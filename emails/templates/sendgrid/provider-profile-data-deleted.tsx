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
 * provider_profile_data_deleted: the expert profile's data is deleted while the person's app profile stays (the professional
 * twin of client_account_data_deleted). No button: the profile has gone. Calm: this is a deletion.
 */
export default function ProviderProfileDataDeletedEmail() {
  return (
    <TransactionalLayout preview="Your SeeMyHealth expert profile's data has been deleted." title="For Experts">
      <Eyebrow>Profile deleted</Eyebrow>
      <Heading>Your Expert Profile's Data Is Deleted</Heading>
      <Greeting />
      <Body>
        As you asked, we've permanently deleted your expert profile's data: your profile,
        availability and photos.
      </Body>
      <Body>
        Some records stay with your practices as their own, such as notes you wrote and payments, and
        a few we're required to keep for a while.
      </Body>
      <Small>Your sign-in stays, for your SeeMyHealth app profile.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
