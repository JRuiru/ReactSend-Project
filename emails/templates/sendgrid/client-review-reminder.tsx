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

/** CLIENT_REVIEW_REMINDER: a gentle second ask to review a session the client hasn't reviewed yet. */
export default function ReviewReminderEmail() {
  return (
    <TransactionalLayout preview="Got a minute? Your review helps others choose.">
      <Eyebrow>A quick favour</Eyebrow>
      <Heading>Got a Minute for a Review?</Heading>
      <Greeting />
      <Body>
        Got a moment? Tell others how your session<IfField name="expert_name"> with{" "}
        {field("expert_name")}</IfField> went. Your review helps people choose the right expert.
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

      <Small>No pressure. If now's not a good time, just leave it.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
