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

/** PROVIDER_BOOKING_MOVED: a client moved their session to a new time. */
export default function ProviderBookingMovedEmail() {
  return (
    <TransactionalLayout preview={`${field("client_name")} moved their session`} title="For Experts">
      <Eyebrow>Session moved</Eyebrow>
      <Heading>Session Moved</Heading>
      <Greeting />
      <Body>{field("client_name")} has moved their session. Here's the new time.</Body>

      <DetailCard
        rows={[
          ["Client", field("client_name")],
          ["Service", field("service_name")],
          ["New date", field("booking_date")],
        ]}
        footnote={<>Booking ID: {field("booking_id")}</>}
      />

      <IfField name="missed_sentence">
        <Small>{field("missed_sentence")}.</Small>
      </IfField>

      <IfField name="action_url">
        <Cta href={field("action_url")}>View Booking</Cta>
      </IfField>

      <SignOff />
    </TransactionalLayout>
  );
}
