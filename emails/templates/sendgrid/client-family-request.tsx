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

/** CLIENT_FAMILY_REQUEST: someone asks this person to join their family circle. */
export default function FamilyInviteEmail() {
  return (
    <TransactionalLayout preview="Somebody wants you in their family circle.">
      <HeroImage
        src={image("app-family-sharing")}
        width={1024}
        height={768}
        alt="The SeeMyHealth app's family screen"
      />

      <Eyebrow>Family request</Eyebrow>
      <Heading>
        {"{{#if inviter_name}}"}{field("inviter_name")} Wants{"{{else}}"}Someone Wants{"{{/if}}"} You in
        Their Family Circle
      </Heading>
      <Body>
        Family on SeeMyHealth means keeping an eye on each other, nicely. Spot the untouched water
        bottle, cheer the good nights, and finally win the "I'm fine, honestly" argument.
      </Body>
      <Body>Everyone decides what they share, and you can change your mind whenever you like.</Body>

      <Cta href={field("action_url")}>See the Request</Cta>

      <Small>Not sure who this is? Just leave it. Nothing is shared unless you say yes.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
