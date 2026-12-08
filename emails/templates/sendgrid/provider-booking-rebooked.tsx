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

/** PROVIDER_BOOKING_REBOOKED: a client rebooked after the expert cancelled their session. */
export default function ProviderBookingRebookedEmail() {
  return (
    <TransactionalLayout preview={`${field("client_name")} has rebooked`} title="For Experts">
      <Eyebrow>Rebooked</Eyebrow>
      <Heading>Back in Your Calendar</Heading>
      <Greeting />
      <Body>
        {field("client_name")} has rebooked after their cancelled session. Here's the new one.
      </Body>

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
