import * as React from "react";
import {
  Body,
  Cta,
  Eyebrow,
  Greeting,
  Heading,
  IfField,
  SignOff,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/** PROVIDER_DISPUTE_UPDATED: a client raised a problem with a session, or the dispute moved on. */
export default function ProviderDisputeUpdatedEmail() {
  return (
    <TransactionalLayout preview="There's news on a dispute" title="For Experts">
      <Eyebrow>Dispute</Eyebrow>
      <Heading>Dispute Update</Heading>
      <Greeting />
      <IfField name="headline">
        <Body>{field("headline")}.</Body>
      </IfField>
      <Body>Open the dispute to see where it stands and what happens next.</Body>

      <IfField name="action_url">
        <Cta href={field("action_url")}>View the Dispute</Cta>
      </IfField>

      <SignOff />
    </TransactionalLayout>
  );
}
