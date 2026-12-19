import * as React from "react";
import {
  Body,
  Cta,
  Eyebrow,
  Greeting,
  Heading,
  IfField,
  SignOff,
  Small,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/**
 * client_profile_closing: the patient profile began closing (accountdeletion, as it began), while the person's expert
 * profile stays. When its data goes (purge_date, may be blank) and how to restore it before then.
 */
export default function ProfileClosingEmail() {
  return (
    <TransactionalLayout preview="Your SeeMyHealth profile is closing. You have 30 days to change your mind.">
      <Eyebrow>Profile closing</Eyebrow>
      <Heading>Your Profile Is Closing</Heading>
      <Greeting />
      <Body>
        As you asked, we've started closing your SeeMyHealth profile. Its data, including your
        health data and history, will be deleted after 30 days<IfField name="purge_date">, on {field("purge_date")}</IfField>.
      </Body>
      <Body>
        Changed your mind? Sign in before then and choose Restore to bring your profile back.
      </Body>

      <Cta href={field("action_url")}>Open SeeMyHealth</Cta>

      <Small>Your expert profile isn't affected, and the Provider app carries on as normal.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
