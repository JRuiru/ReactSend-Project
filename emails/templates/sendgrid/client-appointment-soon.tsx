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

/** CLIENT_APPOINTMENT_SOON: sent an hour before a session starts, so the person can get ready or set off. */
export default function AppointmentSoonEmail() {
  return (
    <TransactionalLayout preview="Your session starts in about an hour.">
      <Eyebrow>Starting soon</Eyebrow>
      <Heading>Your Session Starts Soon</Heading>
      <Greeting />
      <Body>
        Your session<IfField name="expert_name"> with {field("expert_name")}</IfField> starts in about an
        hour. Now's a good time to get ready, or to set off if you're going in.
      </Body>

      <DetailCard
        rows={[
          ["Expert", field("expert_name")],
          ["Service", field("service_name")],
          ["Date", field("appointment_date")],
          ["Time", field("appointment_time")],
        ]}
      />

      <IfField name="action_url">
        <Cta href={field("action_url")}>View Appointment</Cta>
      </IfField>

      <Small>Plans changed? Your options are on the appointment in the app.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
