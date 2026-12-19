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
 * provider_profile_closing: the expert profile began closing (accountdeletion, as it began), while the person's app
 * profile stays. When its data goes (purge_date, may be blank) and how to restore it before then.
 */
export default function ProviderProfileClosingEmail() {
  return (
    <TransactionalLayout preview="Your SeeMyHealth expert profile is closing. You have 30 days to change your mind." title="For Experts">
      <Eyebrow>Profile closing</Eyebrow>
      <Heading>Your Expert Profile Is Closing</Heading>
      <Greeting />
      <Body>
        As you asked, we've started closing your expert profile. Its data, including your profile,
        availability and photos, will be deleted after 30 days<IfField name="purge_date">, on {field("purge_date")}</IfField>.
      </Body>
      <Body>
        Changed your mind? Sign in to the Provider app before then and choose Restore to bring your
        profile back.
      </Body>

      <Cta href={field("action_url")}>Open SeeMyHealth</Cta>

      <Small>Your SeeMyHealth app profile isn't affected and carries on as normal.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
