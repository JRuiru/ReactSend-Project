import * as React from "react";
import {
  Body,
  Cta,
  DetailCard,
  Eyebrow,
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
      <Body>
        You've been asked to fill in a form<IfField name="expert_name"> by {field("expert_name")}</IfField>.
        Your answers go straight to your expert, so they're ready for your next session.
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
