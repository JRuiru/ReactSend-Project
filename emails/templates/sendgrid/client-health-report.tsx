import * as React from "react";
import { image } from "../../components/links";
import {
  Body,
  Cta,
  Eyebrow,
  Greeting,
  Heading,
  HeroImage,
  SignOff,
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
      <Greeting />
      <Body>
        Your sleep, steps, meals and mood, side by side, so you can see how it all fits together. Open
        it whenever you have a quiet minute.
      </Body>

      <Cta href={field("action_url")}>Read Your Report</Cta>

      <SignOff />
    </TransactionalLayout>
  );
}
