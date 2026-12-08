import * as React from "react";
import { SUPPORT_EMAIL } from "../../components/links";
import { Body, Eyebrow, Heading, SignOff, Small, TransactionalLayout } from "../../components/Transactional";

/**
 * Feedback (thank you): the sender's thank-you for in-app feedback (`internal/feedback`). Fields:
 * name, is_feature_request. Sent from noreply@ with no Reply-To, so it points at support rather than
 * asking for a reply.
 */
export default function FeedbackAckEmail() {
  return (
    <TransactionalLayout preview="Thanks for your feedback. It's with the team now." sendsFooterFields={false}>
      <Eyebrow>Feedback received</Eyebrow>
      <Heading>Thanks for Your Feedback</Heading>
      <Body>{"{{#if name}}"}Hi {"{{name}}"},{"{{else}}"}Hi,{"{{/if}}"}</Body>
      <Body>
        {"{{#if is_feature_request}}"}Thanks for the idea. It's with the team now, and ideas like
        yours decide what we build next.{"{{else}}"}Thanks for telling us how SeeMyHealth is working
        for you. It's with the team now, and we're looking into it.{"{{/if}}"}
      </Body>
      <Small>Anything to add? Write to {SUPPORT_EMAIL} and we'll pick it up.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
