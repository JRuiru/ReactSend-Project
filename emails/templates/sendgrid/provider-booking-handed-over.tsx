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

/** PROVIDER_BOOKING_HANDED_OVER: a client moved their session to a colleague at the centre, at the same time. */
export default function ProviderBookingHandedOverEmail() {
  return (
    <TransactionalLayout preview={`${field("client_name")} moved their session to ${field("colleague_name")}`} title="For Experts">
      <Eyebrow>Session moved</Eyebrow>
      <Heading>Handed to a Colleague</Heading>
      <Greeting />
      <Body>
        {field("client_name")} moved their session to {field("colleague_name")} at your centre, at the same
        time. It's off your schedule now.
      </Body>

      <DetailCard
        rows={[
          ["Client", field("client_name")],
          ["Service", field("service_name")],
          ["Date", field("booking_date")],
          ["Now with", field("colleague_name")],
        ]}
        footnote={<>Booking ID: {field("booking_id")}</>}
      />

      <IfField name="action_url">
        <Cta href={field("action_url")}>View Schedule</Cta>
      </IfField>

      <SignOff />
    </TransactionalLayout>
  );
}
