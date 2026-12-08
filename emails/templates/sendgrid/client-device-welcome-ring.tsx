import * as React from "react";
import { CompleteYourSet } from "../../components/CompleteYourSet";
import {
  Body,
  Cta,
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
 * CLIENT_DEVICE_WELCOME_RING: the first time this account paired a ring. The first week's habits, in
 * the app's own words (RingWords: the fit, the charge, the sync, the finger it's on).
 */
export default function DeviceWelcomeRingEmail() {
  return (
    <TransactionalLayout preview="Your ring is on. Here's how to get the most from your first week.">
      <Eyebrow>Ring One</Eyebrow>
      <Heading>Your Ring Is On</Heading>
      <Greeting />
      <Body>
        Your ring is paired and already talking to the app. Wear it tonight and your sleep, heart rate
        and movement start showing up, with your trends taking shape over the first week.
      </Body>

      <Tips
        title="For your first week"
        tips={[
          "Wear it snug but comfy: it should still turn with a gentle push.",
          "Keep it on overnight, so every night's sleep is tracked.",
          "Charge it while you shower or have breakfast, so no night is missed. A full charge takes about an hour.",
          "It syncs by itself whenever the app is open and your ring is close by. Open the app every couple of days so nothing on your ring gets overwritten.",
          "Moved it to another finger? Update it in Ring details so readings stay accurate.",
        ]}
      />

      <Cta href={field("action_url")}>See Your Ring</Cta>

      <Small>We'll let you know when it's getting low, and remind you in the evening if it needs a charge.</Small>

      <SignOff />

      <CompleteYourSet source="sendgrid" exclude={["ring"]} />
    </TransactionalLayout>
  );
}
