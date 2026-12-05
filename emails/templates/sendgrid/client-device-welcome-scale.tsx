import * as React from "react";
import { CompleteYourSet } from "../../components/CompleteYourSet";
import {
  Body,
  Cta,
  DetailCard,
  Eyebrow,
  Greeting,
  Heading,
  SignOff,
  Small,
  Tips,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/**
 * CLIENT_DEVICE_WELCOME_SCALE: the first time this account paired a scale. How to weigh in well, in
 * the app's own words (ScaleWords: barefoot on the pads, the Pro's handles, before you weigh in, Just
 * me and Shared). model is "The Scale" or "The Scale Pro" (blank when the app did not know it), which
 * picks the stance: the Pro reads through its handles too.
 */
export default function DeviceWelcomeScaleEmail() {
  return (
    <TransactionalLayout preview="Your scale is all set. A few tips for steady weigh-ins.">
      <Eyebrow>{"{{#if model}}"}{field("model")}{"{{else}}"}The Scale{"{{/if}}"}</Eyebrow>
      <Heading>Your Scale Is All Set</Heading>
      <Greeting />
      <Body>
        Your scale is paired, and every weigh-in lands in Body trends on its own. Next time, just tap
        Measure and step on.
      </Body>

      <Tips
        title="For steady weigh-ins"
        tips={[
          "Step on barefoot, dry feet on the metal pads. That's how it reads body fat and muscle as well as weight.",
          <>
            {'{{#equals model "The Scale Pro"}}'}Pull out the handle bar and grip it firmly, thumbs on the
            electrodes, arms straight down until it's done.{"{{else}}"}Stand tall, weight even on both feet,
            arms relaxed by your sides until it's done.{"{{/equals}}"}
          </>,
          "Weigh in at the same time each day, ideally in the morning before breakfast.",
          "Just exercised, or had a big dinner? Tell the app before you weigh in, and Body trends will explain the change.",
        ]}
      />

      <Body>How you use it decides whose weigh-ins come to you. You picked one while setting up:</Body>
      <DetailCard
        rows={[
          ["Just me", "Only you step on it. Readings save even without your phone, and sync when it next connects."],
          [
            "Shared",
            "Others use it too. Readings save only while you measure in the app, so nobody else's weight lands in your trends.",
          ],
        ]}
        footnote="Change how it's used any time in Manage."
      />

      <Cta href={field("action_url")}>See Your Scale</Cta>

      <Small>Day-to-day changes are mostly water. The trend over a few weeks tells the real story.</Small>

      <SignOff />

      <CompleteYourSet source="sendgrid" exclude={["scale"]} />
    </TransactionalLayout>
  );
}
