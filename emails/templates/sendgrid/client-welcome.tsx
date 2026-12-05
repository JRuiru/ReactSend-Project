import { Text } from "@react-email/components";
import * as React from "react";
import { CompleteYourSet } from "../../components/CompleteYourSet";
import { image } from "../../components/links";
import {
  Body,
  Cta,
  DetailCard,
  Divider,
  Eyebrow,
  Heading,
  HeroImage,
  SignOff,
  Small,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/**
 * CLIENT_WELCOME: the first email anybody gets from us, sent once they have typed their name on
 * onboarding's first screen (accounts' PersonNamed). client_name is that first name; blank, the
 * greeting is a plain "Welcome".
 */
export default function WelcomeEmail() {
  return (
    <TransactionalLayout preview="Hey. Your body's talking. Now you can listen.">
      <HeroImage
        src={image("lifestyle-sun-portrait")}
        width={768}
        height={768}
        alt="Someone smiling in the morning sun"
      />

      <Eyebrow>
        {"{{#if client_name}}"}Welcome, {field("client_name")}{"{{else}}"}Welcome to SeeMyHealth{"{{/if}}"}
      </Eyebrow>
      <Heading>Hey. Your Body's Talking.</Heading>
      <Body>
        Sleep, steps, meals and water keep dropping hints. SeeMyHealth puts them side by side so
        they finally make sense together. Stop guessing. Start listening.
      </Body>
      <Body>It works from day one, no device needed. Here's a good place to start:</Body>

      <DetailCard
        rows={[
          ["Log", "A meal, a glass of water, how you're feeling (be honest)"],
          ["Set", "A goal or two. Your goals, not ours. No guilt trips included."],
          ["Bring", "Your people. Family, friends, maybe a challenge."],
        ]}
      />

      <Cta href={field("action_url")}>Open the App</Cta>

      <Divider />

      <Text style={asideHeading}>Already Have a Fitness Tracker?</Text>
      <Small>
        Keep it. Seriously, we're not the jealous type. Switch on Apple Health or Health Connect and
        its steps, heart rate and sleep land right next to everything else.
      </Small>
      <Small>Premium is on us for your first two weeks, so go and have a proper look around.</Small>

      <SignOff />

      <CompleteYourSet
        source="sendgrid"
        heading="When You Fancy a Device"
        line="None needed to start. When you want the app to see more, each of these adds its own part of the picture."
      />
    </TransactionalLayout>
  );
}

const asideHeading = { fontSize: "16px", fontWeight: "600" as const, color: "#f5f5f5", margin: "0 0 8px 0" };
