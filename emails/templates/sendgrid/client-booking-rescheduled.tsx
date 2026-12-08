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

/** CLIENT_BOOKING_RESCHEDULED: a booking has moved to a new time. */
export default function AppointmentRescheduledEmail() {
  return (
    <TransactionalLayout preview="Your booking has moved. Here's the new time.">
      <Eyebrow>Booking moved</Eyebrow>
      <Heading>New Time, Same Session</Heading>
      <Greeting />
      <Body>Your booking has moved to a new time. Pop it in your calendar so it doesn't slip by.</Body>

      <DetailCard
        rows={[
          ["Expert", field("expert_name")],
          ["Service", field("service_name")],
          ["New date", field("appointment_date")],
          ["New time", field("appointment_time")],
        ]}
        footnote={<>Booking ID: {field("booking_id")}</>}
      />

      <Cta href={field("action_url")}>View Booking</Cta>

      <Small>Doesn't suit you? You can change or cancel it from the app.</Small>

      <SignOff />
    </TransactionalLayout>
  );
}
