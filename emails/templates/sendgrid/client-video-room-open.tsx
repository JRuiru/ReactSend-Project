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

/** CLIENT_VIDEO_ROOM_OPEN: the room for a video session is open to join. */
export default function VideoRoomOpenEmail() {
  return (
    <TransactionalLayout preview="Your video room is open. Join when you're ready.">
      <Eyebrow>Room open</Eyebrow>
      <Heading>Your Video Room Is Open</Heading>
      <Greeting />
      <Body>
        The room for your session<IfField name="expert_name"> with {field("expert_name")}</IfField> is
        open. Join whenever you're ready.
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
        <Cta href={field("action_url")}>Join Session</Cta>
      </IfField>

      <Small>A quiet spot and a good connection make all the difference.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
