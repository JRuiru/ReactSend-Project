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
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/** PROVIDER_CLIENT_RISK: a client's check-in answers say they may be at risk; sent the moment they submit. */
export default function ProviderClientRiskEmail() {
  return (
    <TransactionalLayout preview={`${field("client_name")}'s check-in needs you now`} title="For Experts">
      <Eyebrow>Urgent</Eyebrow>
      <Heading>Please Reach Out Now</Heading>
      <Greeting />
      <Body>
        {field("client_name")}'s check-in answers suggest they may be at risk. They were shown where to
        find urgent help.
      </Body>
      <Body>Please contact them now.</Body>

      <DetailCard
        rows={[
          ["Client", field("client_name")],
          ["Form", <>{field("form_title")}{field("result")}</>],
        ]}
      />

      <IfField name="action_url">
        <Cta href={field("action_url")}>Open Their Answers</Cta>
      </IfField>

      <SignOff />
    </TransactionalLayout>
  );
}
