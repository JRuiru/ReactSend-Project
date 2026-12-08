import * as React from "react";
import { Link } from "@react-email/components";
import { DetailCard, Eyebrow, Heading, Pre, Small, TransactionalLayout } from "../../components/Transactional";
import { Mono, OrElse, SenderEmail, dim, link, preWrap } from "../../components/TeamParts";

/**
 * Bug report (team): a bug report from the app (POST /client/feedback/bug-reports), copied to the
 * team inbox with Reply-To the reporter (`internal/feedback`). Team-internal: no marketing. Fields:
 * report_label, report_id, area, message, deletion_reason, deletion_reason_label, screenshot_urls,
 * sender_name, sender_email, identity_id, submitted_at, has_diagnostics, app_version, platform,
 * os_version, device_model, paired_devices, app_log.
 */
export default function BugReportTeamEmail() {
  return (
    <TransactionalLayout preview="A new bug report from the app." title="Team" sendsFooterFields={false}>
      <Eyebrow>Bug report</Eyebrow>
      <Heading>Bug Report {"{{report_label}}"}</Heading>
      <Small>
        Area: {"{{area}}"}
        {"{{#if deletion_reason}}"} · sent from the delete-account flow{"{{/if}}"}. Reply to this email
        to reach them.
      </Small>

      <DetailCard
        rows={[
          ["What happened", <span style={preWrap}>{"{{message}}"}</span>],
          [
            "Screenshots",
            <>
              {"{{#if screenshot_urls}}"}
              {"{{#each screenshot_urls}}"}
              <Link href="{{this}}" style={link}>
                Open screenshot
              </Link>{" "}
              {"{{/each}}"}
              {"{{else}}"}
              <span style={dim}>(none)</span>
              {"{{/if}}"}
            </>,
          ],
        ]}
        footnote="Screenshot links expire 15 minutes after this email was sent."
      />

      {"{{#if deletion_reason}}"}
      <DetailCard
        rows={[
          [
            "Why they're leaving",
            <>
              {"{{deletion_reason_label}}"} <span style={dim}>({"{{deletion_reason}}"})</span>
            </>,
          ],
        ]}
      />
      {"{{/if}}"}

      <DetailCard
        rows={[
          ["Name", <OrElse name="sender_name" fallback="(unknown)" />],
          ["Email", <SenderEmail />],
          ["Account", <Mono>{"{{identity_id}}"}</Mono>],
          ["Sent (UTC)", "{{submitted_at}}"],
        ]}
      />

      {"{{#if has_diagnostics}}"}
      <DetailCard
        rows={[
          ["App", "{{app_version}}"],
          ["Platform", "{{platform}}"],
          ["OS", "{{os_version}}"],
          ["Device", "{{device_model}}"],
          ["Paired", <OrElse name="paired_devices" fallback="(none)" />],
        ]}
      />
      {"{{#if app_log}}"}
      <Small>App log (the last 8 KB; the whole log is on the report)</Small>
      <Pre>{"{{app_log}}"}</Pre>
      {"{{/if}}"}
      {"{{else}}"}
      <Small>No diagnostics: they switched "Include app logs and device info" off.</Small>
      {"{{/if}}"}

      <Small>
        Report <Mono>{"{{report_id}}"}</Mono>. They were told: "We'll email you when there's a fix,
        usually within a few days."
      </Small>
    </TransactionalLayout>
  );
}
