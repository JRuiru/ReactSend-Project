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
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/** PROVIDER_SESSION_MISSED: a session was recorded a no-show, the client's or the expert's. */
export default function ProviderSessionMissedEmail() {
  return (
    <TransactionalLayout preview={`Missed: ${field("client_name")}'s session`} title="For Experts">
      <Eyebrow>Missed session</Eyebrow>
      <Heading>A Missed Session</Heading>
      <Greeting />
      <IfField name="missed_sentence">
        <Body>{field("missed_sentence")}.</Body>
      </IfField>
      <Body>Here's the session it was recorded against.</Body>

      <DetailCard
        rows={[
          ["Client", field("client_name")],
          ["Service", field("service_name")],
          ["Date", field("booking_date")],
        ]}
        footnote={<>Booking ID: {field("booking_id")}</>}
      />

      <IfField name="action_url">
        <Cta href={field("action_url")}>View Booking</Cta>
      </IfField>

      <SignOff />
    </TransactionalLayout>
  );
}
