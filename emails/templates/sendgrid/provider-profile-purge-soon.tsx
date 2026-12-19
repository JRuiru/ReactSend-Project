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
 * provider_profile_purge_soon: a week before a closing expert profile's data is deleted (accountdeletion's daily sweep, once).
 * The last week in which signing in to the Provider app restores it.
 */
export default function ProviderProfilePurgeSoonEmail() {
  return (
    <TransactionalLayout preview="A week left to keep your SeeMyHealth expert profile." title="For Experts">
      <Eyebrow>A week to go</Eyebrow>
      <Heading>A Week Left to Keep Your Expert Profile</Heading>
      <Greeting />
      <Body>
        Just so you know, your expert profile closes for good in a week<IfField name="purge_date">, on {field("purge_date")}</IfField>, when its data will be
        deleted.
      </Body>
      <Body>
        If you'd like to keep it, sign in to the Provider app before then and choose Restore.
      </Body>

      <Cta href={field("action_url")}>Open SeeMyHealth</Cta>

      <Small>Happy for it to go? There's nothing you need to do.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
