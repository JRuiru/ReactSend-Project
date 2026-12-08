import * as React from "react";
import { CompleteYourSet } from "../../components/CompleteYourSet";
import { image } from "../../components/links";
import {
  Body,
  Cta,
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
 * CLIENT_DEVICE_WELCOME_BOTTLE: the first time this account paired a bottle (Hydra One). Every sip
 * counted with no logging, and the glow reminders, in the app's own words (BottleWords: sips counted,
 * glow reminders, Smart timing, charging, syncing). model is "Hydra One", or blank when the app did
 * not know it. The bottle is one per account, so there is no Just me or Shared to explain.
 */
export default function DeviceWelcomeBottleEmail() {
  return (
    <TransactionalLayout preview="Your bottle is all set. Fill it up and every sip counts toward your day.">
      <HeroImage
        src={image("bottle-smart-reminder")}
        width={1366}
        height={768}
        alt="Hydra One on a side table while someone checks the app"
      />
      <Eyebrow>Hydra One</Eyebrow>
      <Heading>Your Bottle Is All Set</Heading>
      <Greeting />
      <Body>
        Your bottle is paired and linked to this phone. Fill it up and drink as usual: every sip is
        counted for you, with no logging, and your water counts toward your day in Nutrition.
      </Body>

      <Tips
        title="For your first few days"
        tips={[
          "Set a water goal in the app, so Smart glow reminders know your pace.",
          "Pick how it reminds you in Manage: Smart lights up only when you're behind for the time of day, or a gentle glow every hour.",
          "It syncs by itself whenever the app is open and your bottle is close by. Open the app every few days so nothing on your bottle gets overwritten.",
          "Plug it in overnight and it's ready by morning. Sips still count while it charges.",
        ]}
      />

      <Cta href={field("action_url")}>See Your Bottle</Cta>

      <Small>We'll let you know when it's getting low, and remind you in the evening if it needs a charge.</Small>

      <SignOff />

      <CompleteYourSet source="sendgrid" exclude={["hydra"]} />
    </TransactionalLayout>
  );
}
