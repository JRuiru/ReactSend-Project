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
 * provider_account_purge_soon: a week before a deleted account's data goes, told to someone whose only profile is their expert
 * one (accountdeletion's daily sweep, once). The last week in which signing in restores it.
 */
export default function ProviderAccountPurgeSoonEmail() {
  return (
    <TransactionalLayout preview="A week left to keep your SeeMyHealth account." title="For Experts">
      <Eyebrow>A week to go</Eyebrow>
      <Heading>A Week Left to Keep Your Account</Heading>
      <Greeting />
      <Body>
        Just so you know, your SeeMyHealth account will be deleted for good in a week<IfField name="purge_date">, on {field("purge_date")}</IfField>.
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
