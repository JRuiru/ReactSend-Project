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

/** PROVIDER_FORM_COMPLETED: a client sent their answers to a form or check-in. */
export default function ProviderFormCompletedEmail() {
  return (
    <TransactionalLayout preview={`${field("client_name")} sent their answers`} title="For Experts">
      <Eyebrow>Answers in</Eyebrow>
      <Heading>New Answers In</Heading>
      <Greeting />
      <Body>{field("client_name")} has sent their answers. They're ready for you to read in the app.</Body>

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
