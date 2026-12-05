import * as React from "react";
import { CompleteYourSet } from "../../components/CompleteYourSet";
import { LINKS, image } from "../../components/links";
import {
  Body,
  Cta,
  Eyebrow,
  Greeting,
  Heading,
  HeroImage,
  SignOff,
  Small,
  Steps,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/**
 * CLIENT_WELCOME: the first email anybody gets from us, and the first thing SeeMyHealth says to them
 * outside the app. Sent once they have typed their name on onboarding's first screen (accounts'
 * PersonNamed), so first_name is that name; blank, the heading and greeting go without it.
 *
 * It reads like the app: their first week as three steps, each opening the place in the app where it
 * happens (links.seemyhealth.ai paths both apps route: /home, /devices, /mood), then the button to
 * Home (action_url), a warm sign-off, and the shop's set last.
 */
export default function WelcomeEmail() {
  return (
    <TransactionalLayout preview="Lovely to meet you. Here's your first week with SeeMyHealth, in three easy steps.">
      <HeroImage
        src={image("lifestyle-sun-portrait")}
        width={768}
        height={768}
        alt="Someone smiling in the morning sun"
      />

      <Eyebrow>Welcome to SeeMyHealth</Eyebrow>
      <Heading>
        {"{{#if first_name}}"}Lovely to Meet You, {field("first_name")}
        {"{{else}}"}Lovely to Meet You{"{{/if}}"}
      </Heading>
      <Greeting />
      <Body>
        Thanks for joining us. SeeMyHealth puts your sleep, movement, meals and mood side by side, so
        the little patterns in your days start to make sense together.
      </Body>
      <Body>Here's a gentle first week. Each step takes a minute or two, in any order you like.</Body>

      <Steps
        steps={[
          {
            title: "Finish Setting Up",
            text: "Pick a goal or two that feel right for you. Anything you skipped earlier is waiting on Home, one tap away.",
            link: { href: `${LINKS}/home`, label: "Open Home" },
          },
          {
            title: "Bring In Your Data",
            text: "Pair a SeeMyHealth device, or switch on Apple Health or Health Connect, and your steps, sleep and heart rate arrive on their own.",
            link: { href: `${LINKS}/devices`, label: "Go to Devices" },
          },
          {
            title: "Try Your First Check-In",
            text: "Tell us how you're feeling today. It takes seconds, and a few weeks in you'll start to see what lifts your days.",
            link: { href: `${LINKS}/mood`, label: "Check In Now" },
          },
        ]}
      />

      <Cta href={field("action_url")}>Open SeeMyHealth</Cta>

      <Small>
        No device needed to start: logging a meal, a glass of water or your mood works from day one.
        Premium is on us for your first two weeks, so have a proper look around.
      </Small>

      <Body>
        We're really glad you're here. Any questions at all, write to us at {field("support_email")} and a
        real person will get back to you.
      </Body>

      <SignOff>Warmly, the SeeMyHealth team</SignOff>

      <CompleteYourSet
        source="sendgrid"
        heading="When You Fancy a Device"
        line="None needed to start. When you want the app to see more, each of these adds its own part of the picture."
      />
    </TransactionalLayout>
  );
}
