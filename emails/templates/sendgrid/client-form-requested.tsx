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

/** CLIENT_FORM_REQUESTED: an expert asked the client to fill in a form. */
export default function FormRequestedEmail() {
  return (
    <TransactionalLayout preview="Your expert has a form for you to fill in.">
      <Eyebrow>A form for you</Eyebrow>
      <Heading>A Form to Fill In</Heading>
      <Greeting />
      <Body>
        {"{{#if expert_name}}"}{field("expert_name")} has{"{{else}}"}Your expert has{"{{/if}}"} asked you
        to fill in a form, so they're ready for your next session. It only takes a few minutes.
      </Body>

      <DetailCard
        rows={[
          ["Form", field("form_title")],
          ["Expert", field("expert_name")],
        ]}
      />

      <IfField name="due_on">
        <Body>It's needed by {field("due_on")}.</Body>
      </IfField>

      <IfField name="action_url">
        <Cta href={field("action_url")}>Open the Form</Cta>
      </IfField>

      <Small>You'll also find it in the app, under My team.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
