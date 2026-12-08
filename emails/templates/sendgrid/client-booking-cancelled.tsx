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

/** CLIENT_BOOKING_CANCELLED: a booking with an expert has been cancelled. */
export default function BookingCancelledEmail() {
  return (
    <TransactionalLayout preview="Your booking is cancelled. Here are the details.">
      <Eyebrow>Booking cancelled</Eyebrow>
      <Heading>Your Booking Is Cancelled</Heading>
      <Greeting />
      <Body>Your session is off the calendar. Here's what was cancelled.</Body>

      <DetailCard
        rows={[
          ["Expert", field("expert_name")],
          ["Service", field("service_name")],
          ["Date", field("appointment_date")],
        ]}
        footnote={<>Booking ID: {field("booking_id")}</>}
      />

      <IfField name="cancellation_reason">
        <Body>The reason given: {field("cancellation_reason")}</Body>
      </IfField>

      <Body>
        Still want to go? Book another time whenever suits you. If you'd paid, any refund follows on
        its own.
      </Body>

      <Cta href={field("action_url")}>Book Again</Cta>

      <SignOff />
    </TransactionalLayout>
  );
}
