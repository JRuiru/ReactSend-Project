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

/** CLIENT_REVIEW_PROMPT: after a session, asks the client to review their expert. */
export default function ReviewPromptEmail() {
  return (
    <TransactionalLayout preview="How was your session? A quick review helps others choose.">
      <Eyebrow>How did it go?</Eyebrow>
      <Heading>How Was Your Session?</Heading>
      <Greeting />
      <Body>
        We hope your session<IfField name="expert_name"> with {field("expert_name")}</IfField> went well. A
        quick review helps others choose the right expert, and it only takes a minute.
      </Body>

      <DetailCard
        rows={[
          ["Expert", field("expert_name")],
          ["Service", field("service_name")],
          ["Date", field("appointment_date")],
        ]}
      />

      <IfField name="action_url">
        <Cta href={field("action_url")}>Write a Review</Cta>
      </IfField>

      <Small>Only people who've had a session can leave a review.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
