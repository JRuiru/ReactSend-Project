import * as React from "react";
import { DetailCard, Eyebrow, Heading, Small, TransactionalLayout } from "../../components/Transactional";
import { Mono, OrElse, SenderEmail, preWrap } from "../../components/TeamParts";

/**
 * Feedback (team): in-app feedback, copied to the team inbox with Reply-To the sender
 * (`internal/feedback`). Team-internal: no marketing. Fields: kind, kind_label, sentiment, message,
 * sender_name, sender_email, identity_id, submitted_at, app_version, os_version, device_model.
 */
export default function FeedbackTeamEmail() {
  return (
    <TransactionalLayout preview="New feedback from the app." title="Team" sendsFooterFields={false}>
      <Eyebrow>App feedback</Eyebrow>
      <Heading>{"{{kind_label}}"}</Heading>
      <Small>Sent from the app's feedback screen. Reply to this email to answer them.</Small>

      <DetailCard rows={[["What they said", <span style={preWrap}>{"{{message}}"}</span>]]} />

      <DetailCard
        rows={[
          ["Name", <OrElse name="sender_name" fallback="(unknown)" />],
          ["Email", <SenderEmail />],
          ["Account", <Mono>{"{{identity_id}}"}</Mono>],
          ["Sent (UTC)", "{{submitted_at}}"],
        ]}
      />

      <DetailCard
        rows={[
          ["App", <OrElse name="app_version" fallback="(not sent)" />],
          ["OS", <OrElse name="os_version" fallback="(not sent)" />],
          ["Device", <OrElse name="device_model" fallback="(not sent)" />],
        ]}
        footnote={
          <>
            Kind <Mono>{"{{kind}}"}</Mono>
            {"{{#if sentiment}}"} · sentiment <Mono>{"{{sentiment}}"}</Mono>
            {"{{/if}}"}
          </>
        }
      />
    </TransactionalLayout>
  );
}
