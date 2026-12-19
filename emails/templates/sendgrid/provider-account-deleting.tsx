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
 * provider_account_deleting: the account began deleting, told to someone whose only profile is their expert one
 * (accountdeletion, as it began). When its data goes (purge_date, may be blank) and how to restore it.
 */
export default function ProviderAccountDeletingEmail() {
  return (
    <TransactionalLayout preview="Your SeeMyHealth account is being deleted. You have 30 days to change your mind." title="For Experts">
      <Eyebrow>Account deleting</Eyebrow>
      <Heading>Your Account Is Being Deleted</Heading>
      <Greeting />
      <Body>
        As you asked, we've started deleting your SeeMyHealth account. Your expert profile and
        everything in it will be deleted after 30 days<IfField name="purge_date">, on {field("purge_date")}</IfField>.
      </Body>
      <Body>
        Changed your mind? Sign in to the Provider app before then and choose Restore, and it's
        all back.
      </Body>

      <Cta href={field("action_url")}>Open SeeMyHealth</Cta>

      <Small>Some records stay with your practices, such as notes you wrote and payments, as their own record.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
