import * as React from "react";
import {
  Body,
  Cta,
  DetailCard,
  Eyebrow,
  Greeting,
  Heading,
  IfField,
  SignOff,
  Small,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/** CLIENT_DISPUTE_UPDATED: the client's dispute moved on (an offer, a reply, SeeMyHealth stepping in, a decision). */
export default function DisputeUpdatedEmail() {
  return (
    <TransactionalLayout preview="There's an update on your dispute.">
      <Eyebrow>Dispute update</Eyebrow>
      <Heading>An Update on Your Dispute</Heading>
      <Greeting />

      <IfField name="headline">
        <Body>{field("headline")}.</Body>
      </IfField>

      <Body>The details, and what happens next, are waiting for you in the app.</Body>

      <IfField name="action_url">
        <Cta href={field("action_url")}>View the Dispute</Cta>
      </IfField>

      <Small>Questions along the way? Write to us at the address below and we'll help.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
