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

/** CLIENT_BOOKING_NOW_VIRTUAL: the client changed their in-person session to a Video visit; this confirms it. */
export default function BookingNowVirtualEmail() {
  return (
    <TransactionalLayout preview="Your session is now a video call. Join from the app.">
      <Eyebrow>Now a Video visit</Eyebrow>
      <Heading>Your Session Is Now a Video Call</Heading>
      <Greeting />
      <Body>
        All changed. Your session<IfField name="expert_name"> with {field("expert_name")}</IfField> is now
        a video call, so you can join from wherever you are.
      </Body>

      <DetailCard
        rows={[
          ["Expert", field("expert_name")],
          ["Service", field("service_name")],
          ["Date", field("appointment_date")],
          ["Time", field("appointment_time")],
        ]}
        footnote={<>Booking ID: {field("booking_id")}</>}
      />

      <Body>When it's time, open the appointment in the app and tap Join session.</Body>

      <IfField name="action_url">
        <Cta href={field("action_url")}>View Appointment</Cta>
      </IfField>

      <Small>A quiet spot and a good connection make all the difference.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
