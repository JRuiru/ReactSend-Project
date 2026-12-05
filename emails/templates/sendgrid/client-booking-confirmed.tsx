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

/** CLIENT_BOOKING_CONFIRMED: a booking with an expert is confirmed. */
export default function BookingConfirmedEmail() {
  return (
    <TransactionalLayout preview="You're booked in. Here's everything you need.">
      <Eyebrow>Booking confirmed</Eyebrow>
      <Heading>You're Booked In</Heading>
      <Body>
        It's official. Here's everything you need for your session, all in one place (no digging
        through your inbox later).
      </Body>

      <DetailCard
        rows={[
          ["Expert", field("expert_name")],
          ["Service", field("service_name")],
          ["Date", field("appointment_date")],
          ["Time", field("appointment_time")],
          ["Type", field("visit_type")],
          ["Location", field("location")],
          ["Amount", `${field("amount")} ${field("currency")}`],
        ]}
        footnote={<>Booking ID: {field("booking_id")}</>}
      />

      <Cta href={field("action_url")}>View Booking</Cta>

      <Body>
        A little prep goes a long way. Jot down your questions, and make sure your devices have
        synced so your expert sees the latest. Video visit? Pyjamas are allowed. We won't tell.
      </Body>
      <Small>Plans changed? You can reschedule or cancel right from the app.</Small>

      <SignOff />
    </TransactionalLayout>
  );
}
