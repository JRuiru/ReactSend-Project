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
 * client_profile_purge_soon: a week before a closing patient profile's data is deleted (accountdeletion's daily sweep, once).
 * The last week in which signing in restores it.
 */
export default function ProfilePurgeSoonEmail() {
  return (
    <TransactionalLayout preview="A week left to keep your SeeMyHealth profile.">
      <Eyebrow>A week to go</Eyebrow>
      <Heading>A Week Left to Keep Your Profile</Heading>
      <Greeting />
      <Body>
        Just so you know, your SeeMyHealth profile closes for good in a week<IfField name="purge_date">, on {field("purge_date")}</IfField>, when its data
        will be deleted.
      </Body>
      <Body>
        If you'd like to keep it, sign in before then and choose Restore.
      </Body>

      <Cta href={field("action_url")}>Open SeeMyHealth</Cta>

      <Small>Happy for it to go? There's nothing you need to do.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
