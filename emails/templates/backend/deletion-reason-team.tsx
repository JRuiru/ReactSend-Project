import * as React from "react";
import { DetailCard, Eyebrow, Heading, Small, TransactionalLayout } from "../../components/Transactional";
import { Mono, dim, preWrap } from "../../components/TeamParts";

/**
 * Deletion reason (team): account deletion's "Tell us more" answer, to the team inbox
 * (`internal/feedback`, from accountdeletion's DeletionReasonGiven). Team-internal: no marketing.
 * Fields: deletion_reason, deletion_reason_label, message, identity_id, submitted_at.
 */
export default function DeletionReasonTeamEmail() {
  return (
    <TransactionalLayout preview="An account was deleted. Here's what they told us." title="Team" sendsFooterFields={false}>
      <Eyebrow>Account deleted</Eyebrow>
      <Heading>An Account Was Deleted</Heading>
      <Small>What they told us on the way out.</Small>

      <DetailCard
        rows={[
          [
            "Reason",
            <>
              {"{{#if deletion_reason}}"}
              {"{{deletion_reason_label}}"} <span style={dim}>({"{{deletion_reason}}"})</span>
              {"{{else}}"}
              <span style={dim}>(skipped)</span>
              {"{{/if}}"}
            </>,
          ],
          [
            "Tell us more",
            <>
              {"{{#if message}}"}
              <span style={preWrap}>{"{{message}}"}</span>
              {"{{else}}"}
              <span style={dim}>(nothing written)</span>
              {"{{/if}}"}
            </>,
          ],
          ["Account", <Mono>{"{{identity_id}}"}</Mono>],
          ["Deleted (UTC)", "{{submitted_at}}"],
        ]}
        footnote="The account can be restored until its purge, 30 days after deletion. After that it's gone."
      />
    </TransactionalLayout>
  );
}
