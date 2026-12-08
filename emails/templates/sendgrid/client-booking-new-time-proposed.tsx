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

/** CLIENT_BOOKING_NEW_TIME_PROPOSED: an expert suggested a new time; the person accepts or declines in the app. */
export default function AppointmentRescheduleProposedEmail() {
  return (
    <TransactionalLayout preview="Your expert suggested a new time. Your call.">
      <Eyebrow>New time suggested</Eyebrow>
      <Heading>How Does This Time Look?</Heading>
      <Greeting />
      <Body>
        {"{{#if expert_name}}"}{field("expert_name")} has{"{{else}}"}Your expert has{"{{/if}}"} suggested a
        new time for your booking. Nothing changes until you say so, so have a look and accept or
        decline in the app.
      </Body>

      <DetailCard
        rows={[
          ["Expert", field("expert_name")],
          ["Service", field("service_name")],
          ["Suggested date", field("appointment_date")],
          ["Suggested time", field("appointment_time")],
        ]}
        footnote={<>Booking ID: {field("booking_id")}</>}
      />

      <Cta href={field("action_url")}>See the New Time</Cta>

      <Small>If you decline, your original time stays exactly as it was.</Small>

      <SignOff />
    </TransactionalLayout>
  );
}
