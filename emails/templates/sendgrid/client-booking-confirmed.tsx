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

/** CLIENT_BOOKING_CONFIRMED: a booking with an expert is confirmed. */
export default function BookingConfirmedEmail() {
  return (
    <TransactionalLayout preview="You're booked in. Here's everything you need for your session.">
      <Eyebrow>Booking confirmed</Eyebrow>
      <Heading>You're Booked In</Heading>
      <Greeting />
      <Body>
        Your session is confirmed. Here's everything you need, all in one place.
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
        Jot down anything you'd like to ask, and open the app before you go so your latest readings
        have synced.
      </Body>
      <Small>Plans changed? You can move or cancel it from the app.</Small>

      <SignOff />
    </TransactionalLayout>
  );
}
