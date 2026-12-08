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

/** PROVIDER_BOOKING_NOW_VIRTUAL: a client made their in-person session a video call. */
export default function ProviderBookingNowVirtualEmail() {
  return (
    <TransactionalLayout preview={`${field("client_name")} made their session a video call`} title="For Experts">
      <Eyebrow>Now a video call</Eyebrow>
      <Heading>Now a Video Call</Heading>
      <Greeting />
      <Body>
        {field("client_name")} has switched their in-person session to a video call. You'll join it from
        the app when it's time.
      </Body>

      <DetailCard
        rows={[
          ["Client", field("client_name")],
          ["Service", field("service_name")],
          ["Date", field("booking_date")],
          ["Where", "Video call"],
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
