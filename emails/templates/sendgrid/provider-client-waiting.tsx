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

/** PROVIDER_CLIENT_WAITING: a video session has started, the client is waiting and the expert hasn't joined. */
export default function ProviderClientWaitingEmail() {
  return (
    <TransactionalLayout preview={`${field("client_name")} is waiting for you`} title="For Experts">
      <Eyebrow>Waiting for you</Eyebrow>
      <Heading>Your Client Is Waiting</Heading>
      <Greeting />
      <Body>
        {field("client_name")} is waiting for your video session, which has already started. Join the call
        and admit them.
      </Body>

      <DetailCard
        rows={[
          ["Client", field("client_name")],
          ["Service", field("service_name")],
          ["Started at", field("appointment_time")],
        ]}
        footnote={<>Booking ID: {field("booking_id")}</>}
      />

      <IfField name="action_url">
        <Cta href={field("action_url")}>Join the Call</Cta>
      </IfField>

      <SignOff />
    </TransactionalLayout>
  );
}
