import * as React from "react";
import { CompleteYourSet } from "../../components/CompleteYourSet";
import { image } from "../../components/links";
import {
  Body,
  Cta,
  DetailCard,
  Eyebrow,
  Greeting,
  Heading,
  HeroImage,
  SignOff,
  Small,
  Tips,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/**
 * CLIENT_DEVICE_WELCOME_BLOOD_ANALYZER: the first time this account paired a blood analyser (Hema
 * One). Calm and practical: how to test well and what the two ways of using it mean, in the app's own
 * words (BloodAnalyzerWords: the test steps, a strip per test, Just me and Shared), never what a
 * result means. model is "Hema One", or blank when the app did not know it.
 */
export default function DeviceWelcomeBloodAnalyzerEmail() {
  return (
    <TransactionalLayout preview="Your Hema One is ready. Here's how to get results you can compare.">
      <HeroImage
        src={image("hema-one-web")}
        width={1366}
        height={768}
        alt="Hema One on a table beside two test strips"
      />
      <Eyebrow>Hema One</Eyebrow>
      <Heading>Your Hema One Is Ready</Heading>
      <Greeting />
      <Body>
        Your meter is paired. Tap Test in the app, insert a strip and your result lands in Blood health,
        saved to your trends. It checks glucose, cholesterol, haemoglobin and uric acid from a fingertip
        drop.
      </Body>

      <Tips
        title="For results you can compare"
        tips={[
          "Wash your hands in warm water and dry them well before each test.",
          "Each test has its own strips. Take one, close the tube straight away, and insert it contacts end first.",
          "Touch the drop to the strip's tip and it draws in by itself. Keep the meter flat and still until the result shows.",
          "Testing glucose or cholesterol? Tell the app when you last ate, as the ranges depend on it.",
        ]}
      />

      <Body>How you use it decides which results come to you. You picked one while setting up:</Body>
      <DetailCard
        rows={[
          ["Just me", "Only you test on it. Results save even without your phone, and sync when it next connects."],
          [
            "Shared",
            "Others test on it too. Results save only while you test in the app, so nobody else's land in your trends.",
          ],
        ]}
        footnote="Change how it's used any time in Manage."
      />

      <Cta href={field("action_url")}>See Your Meter</Cta>

      <Small>
        Results are for keeping track at home. If you're ever worried about one, talk to a health
        professional you trust.
      </Small>

      <SignOff />

      <CompleteYourSet source="sendgrid" exclude={["hema"]} />
    </TransactionalLayout>
  );
}
