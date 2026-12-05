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

/** CLIENT_QUEUE_CALLED: it's the client's turn in a centre's walk-in queue, and where to go. */
export default function QueueCalledEmail() {
  return (
    <TransactionalLayout preview="It's your turn. Head over now.">
      <Eyebrow>Your turn</Eyebrow>
      <Heading>It's Your Turn</Heading>
      <Greeting />
      <Body>
        {"{{#if queue_sentence}}"}<IfField name="ticket_number">{field("ticket_number")}: </IfField>
        {field("queue_sentence")}.{"{{else}}"}They're ready for you, so head over now.{"{{/if}}"}
      </Body>

      <IfField name="action_url">
        <Cta href={field("action_url")}>Open in the App</Cta>
      </IfField>

      <SignOff />
    </TransactionalLayout>
  );
}
