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

/** CLIENT_EXPERT_CANCELLED: the expert cancelled the session; the client can rebook by a deadline or get their money back. */
export default function ExpertCancelledEmail() {
  return (
    <TransactionalLayout preview="Your session was cancelled. Rebook, or get your money back.">
      <Eyebrow>Session cancelled</Eyebrow>
      <Heading>Your Session Was Cancelled</Heading>
      <Greeting />
      <Body>
        {"{{#if expert_name}}"}Sorry, {field("expert_name")} had to cancel your session.{"{{else}}"}Sorry,
        your session had to be cancelled.{"{{/if}}"} You won't lose out.
      </Body>

      <IfField name="reason_sentence">
        <Body>{field("reason_sentence")}</Body>
      </IfField>

      <DetailCard
        rows={[
          ["Expert", field("expert_name")],
          ["Service", field("service_name")],
          ["Date", field("appointment_date")],
        ]}
        footnote={<>Booking ID: {field("booking_id")}</>}
      />

      <Body>
        You can rebook a time that suits you<IfField name="rebook_until"> by {field("rebook_until")}</IfField>,
        or get your money back instead. Whichever suits you.
      </Body>

      <IfField name="action_url">
        <Cta href={field("action_url")}>See Your Options</Cta>
      </IfField>

      <Small>Not sure which to pick? Write to us at the address below and we'll help.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
