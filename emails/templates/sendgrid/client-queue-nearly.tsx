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

/** CLIENT_QUEUE_NEARLY: it's almost the client's turn in a centre's walk-in queue. */
export default function QueueNearlyEmail() {
  return (
    <TransactionalLayout preview="It's almost your turn. Stay close.">
      <Eyebrow>Almost your turn</Eyebrow>
      <Heading>It's Nearly Your Turn</Heading>
      <Greeting />
      <Body>
        {"{{#if queue_sentence}}"}<IfField name="ticket_number">{field("ticket_number")}: </IfField>
        {field("queue_sentence")}.{"{{else}}"}You're nearly up, so stay close to the desk.{"{{/if}}"}
      </Body>
      <Body>We'll tell you again the moment you're called.</Body>

      <IfField name="action_url">
        <Cta href={field("action_url")}>Open in the App</Cta>
      </IfField>

      <SignOff />
    </TransactionalLayout>
  );
}
