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

/** CLIENT_BOOKING_REMINDER: a booked visit is coming up. */
export default function AppointmentReminderEmail() {
  return (
    <TransactionalLayout preview="Your session is coming up. A quick reminder.">
      <Eyebrow>Coming up {field("time_until")}</Eyebrow>
      <Heading>Your Session Is Nearly Here</Heading>
      <Greeting />
      <Body>A quick reminder, so it doesn't sneak up on you. Here's who, when and where.</Body>

      <DetailCard
        rows={[
          ["With", field("expert_name")],
          ["Date", field("appointment_date")],
          ["Time", field("appointment_time")],
          ["Duration", field("duration")],
          ["Type", field("visit_type")],
          ["Location", field("location")],
        ]}
      />

      <Cta href={field("action_url")}>View Booking</Cta>

      <Body>
        Got questions? Jot them down now, while they're fresh. Joining by video? Find a quiet spot
        with a good connection.
      </Body>
      <Small>Can't make it? You can reschedule or cancel from the app.</Small>

      <SignOff />
    </TransactionalLayout>
  );
}
