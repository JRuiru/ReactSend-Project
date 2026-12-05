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
  Small,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/** CLIENT_FAMILY_REQUEST: someone asks this person to join their family circle. */
export default function FamilyInviteEmail() {
  return (
    <TransactionalLayout preview="Somebody would like you in their family circle.">
      <HeroImage
        src={image("app-family-sharing")}
        width={1024}
        height={768}
        alt="The SeeMyHealth app's family screen"
      />

      <Eyebrow>Family request</Eyebrow>
      <Heading>A Family Request for You</Heading>
      <Greeting />
      <Body>
        {"{{#if inviter_name}}"}{field("inviter_name")} would{"{{else}}"}Someone would{"{{/if}}"} like
        you in their family circle, so you can look out for each other. Have a look and decide what
        you're happy to share.
      </Body>

      <Cta href={field("action_url")}>See the Request</Cta>

      <Small>
        Nothing is shared unless you say yes, and you can change what you share any time in Family.
      </Small>
      <SignOff />
    </TransactionalLayout>
  );
}
