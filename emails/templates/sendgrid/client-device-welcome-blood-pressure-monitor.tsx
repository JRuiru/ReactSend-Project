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
 * CLIENT_DEVICE_WELCOME_BLOOD_PRESSURE_MONITOR: the first time this account paired a blood pressure
 * monitor. Calm and practical: how to measure well and what the two ways of using it mean, in the
 * app's own words (BPWords: the measuring steps, the User button, Just me and Shared), never what a
 * reading means. model is "BP Monitor", or blank when the app did not know it.
 */
export default function DeviceWelcomeBloodPressureMonitorEmail() {
  return (
    <TransactionalLayout preview="Your monitor is ready. Here's how to get readings you can compare.">
      <Eyebrow>BP Monitor</Eyebrow>
      <Heading>Your Monitor Is Ready</Heading>
      <Greeting />
      <Body>
        Your blood pressure monitor is paired. Measure with the app open and each reading saves to your
        history the moment the cuff lets go.
      </Body>

      <Tips
        title="For readings you can compare"
        tips={[
          "Rest quietly for 5 minutes first, sitting with your back supported, feet flat and legs uncrossed.",
          "Cuff on your bare upper arm, 2 to 3 cm above the elbow, with your arm resting on a table at heart level.",
          "No talking or moving while it measures. Keep your arm still until the cuff lets go.",
          "Measure at the same times each day, say in the morning and again in the evening.",
        ]}
      />

      <Body>How you use it decides which readings come to you. You picked one while setting up:</Body>
      <DetailCard
        rows={[
          [
            "Just me",
            "Your own monitor at home. Readings taken without the app sync from your User button when it next connects.",
          ],
          ["Shared", "Anyone can use it. Readings save only while you measure in the app; without it, nothing is saved."],
        ]}
        footnote="Measuring without the app? Press your User button first, so the reading comes to you. Change how it's used any time in Manage."
      />

      <Cta href={field("action_url")}>See Your Monitor</Cta>

      <Small>
        Readings are for keeping track at home. If you're ever worried about one, talk to a health
        professional you trust.
      </Small>

      <SignOff />

      <CompleteYourSet source="sendgrid" exclude={["bp"]} />
    </TransactionalLayout>
  );
}
