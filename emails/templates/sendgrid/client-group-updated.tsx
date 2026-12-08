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

/** CLIENT_GROUP_UPDATED: tells the booker of a group session that a guest answered their invitation. */
export default function GroupUpdatedEmail() {
  return (
    <TransactionalLayout preview="One of your guests has answered.">
      <Eyebrow>Who's coming</Eyebrow>
      <Heading>A Guest Has Answered</Heading>
      <Greeting />

      <IfField name="headline">
        <Body>{field("headline")}.</Body>
      </IfField>

      <Body>See who's in, and who's still to answer, in the app.</Body>

      <IfField name="action_url">
        <Cta href={field("action_url")}>See Who's Coming</Cta>
      </IfField>

      <SignOff />
    </TransactionalLayout>
  );
}
