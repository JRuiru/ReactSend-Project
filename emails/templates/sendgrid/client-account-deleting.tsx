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
 * client_account_deleting: the account began deleting (accountdeletion, as it began; told once for every profile). When
 * its data goes (purge_date, may be blank) and how to restore it before then, from either app.
 */
export default function AccountDeletingEmail() {
  return (
    <TransactionalLayout preview="Your SeeMyHealth account is being deleted. You have 30 days to change your mind.">
      <Eyebrow>Account deleting</Eyebrow>
      <Heading>Your Account Is Being Deleted</Heading>
      <Greeting />
      <Body>
        As you asked, we've started deleting your SeeMyHealth account. Everything in it will be
        deleted after 30 days<IfField name="purge_date">, on {field("purge_date")}</IfField>.
      </Body>
      <Body>
        Changed your mind? Sign in before then and choose Restore, and it's all back.
      </Body>

      <Cta href={field("action_url")}>Open SeeMyHealth</Cta>

      <Small>Had a subscription through the App Store or Google Play? They manage it, so do check it's cancelled there too.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
