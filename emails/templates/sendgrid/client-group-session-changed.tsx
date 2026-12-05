import * as React from "react";
import {
  Body,
  Cta,
  Eyebrow,
  Greeting,
  Heading,
  IfField,
  SignOff,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/** CLIENT_GROUP_SESSION_CHANGED: a group session this client is a guest at has moved or been cancelled. */
export default function GroupSessionChangedEmail() {
  return (
    <TransactionalLayout preview="There's a change to your group session.">
      <Eyebrow>Group session</Eyebrow>
      <Heading>Your Group Session Has Changed</Heading>
      <Greeting />

      <IfField name="headline">
        <Body>{field("headline")}.</Body>
      </IfField>

      <Body>Open it in the app to see the latest details.</Body>

      <IfField name="action_url">
        <Cta href={field("action_url")}>See What's Changed</Cta>
      </IfField>

      <SignOff />
    </TransactionalLayout>
  );
}
