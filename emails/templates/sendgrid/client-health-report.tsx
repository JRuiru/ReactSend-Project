import * as React from "react";
import { image } from "../../components/links";
import {
  Body,
  Cta,
  Eyebrow,
  Heading,
  HeroImage,
  SignOff,
  Small,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/** CLIENT_HEALTH_REPORT: the periodic (weekly or monthly) health report is ready in the app. */
export default function HealthReportEmail() {
  return (
    <TransactionalLayout preview="Your report is in. Come and have a look.">
      <HeroImage
        src={image("lifestyle-athlete")}
        width={1366}
        height={768}
        alt="Someone resting after a run"
      />

      <Eyebrow>Your {"{{#if report_period}}"}{field("report_period")} {"{{/if}}"}report</Eyebrow>
      <Heading>Your Report Is In</Heading>
      <Body>
        We've pulled your sleep, steps, meals and mood together, so you can see how it all fits. One
        bad day is just a bad day. A whole stretch side by side shows you what's actually going on.
      </Body>

      <Cta href={field("action_url")}>Read Your Report</Cta>

      <Small>No diagnosis, no lecture. Just a clearer view of you.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
