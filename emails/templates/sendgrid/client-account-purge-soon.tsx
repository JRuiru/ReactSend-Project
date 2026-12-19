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
 * client_account_purge_soon: a week before a deleted account's data goes (accountdeletion's daily sweep, once for all its
 * profiles). The last week in which signing in restores it.
 */
export default function AccountPurgeSoonEmail() {
  return (
    <TransactionalLayout preview="A week left to keep your SeeMyHealth account.">
      <Eyebrow>A week to go</Eyebrow>
      <Heading>A Week Left to Keep Your Account</Heading>
      <Greeting />
      <Body>
        Just so you know, your SeeMyHealth account will be deleted for good in a week<IfField name="purge_date">, on {field("purge_date")}</IfField>.
      </Body>
      <Body>
        If you'd like to keep it, sign in before then and choose Restore.
      </Body>

      <Cta href={field("action_url")}>Open SeeMyHealth</Cta>

      <Small>
        Happy for it to go? There's nothing you need to do. Had a subscription through the App Store
        or Google Play? They manage it, so do check it's cancelled there too.
      </Small>
      <SignOff />
    </TransactionalLayout>
  );
}
