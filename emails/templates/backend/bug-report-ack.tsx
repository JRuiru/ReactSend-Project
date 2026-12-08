import * as React from "react";
import { SUPPORT_EMAIL } from "../../components/links";
import { BigValue, Body, Eyebrow, Heading, SignOff, Small, TransactionalLayout } from "../../components/Transactional";

/**
 * Bug report (acknowledgement): to the person who reported a bug from the app (`internal/feedback`).
 * Fields: name, report_label. Sent from noreply@ with no Reply-To, so it points at support.
 */
export default function BugReportAckEmail() {
  return (
    <TransactionalLayout preview="Thanks for telling us. Your report is with the team." sendsFooterFields={false}>
      <Eyebrow>Bug report</Eyebrow>
      <Heading>Thanks for Telling Us</Heading>
      <Body>{"{{#if name}}"}Hi {"{{name}}"},{"{{else}}"}Hi,{"{{/if}}"}</Body>
      <Body>
        Your report is with the team. We'll email you when there's a fix, usually within a few days.
      </Body>
      <BigValue>{"{{report_label}}"}</BigValue>
      <Small>
        Anything to add? Write to {SUPPORT_EMAIL} and mention {"{{report_label}}"}, so it lands on the
        right report.
      </Small>
      <SignOff />
    </TransactionalLayout>
  );
}
