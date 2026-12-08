import * as React from "react";
import {
  Body,
  Cta,
  DetailCard,
  Eyebrow,
  Greeting,
  Heading,
  IfField,
  SignOff,
  Small,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/** CLIENT_GROUP_EMAIL_INVITE: a booker invited someone by email (maybe with no account yet) to their group session. Email only. */
export default function GroupEmailInviteEmail() {
  return (
    <TransactionalLayout preview="You're invited to a group session on SeeMyHealth.">
      <Eyebrow>You're invited</Eyebrow>
      <Heading>You're Invited to a Group Session</Heading>
      <Greeting />
      <Body>
        {"{{#if booker_name}}"}{field("booker_name")} would{"{{else}}"}Someone would{"{{/if}}"} like you
        to join them<IfField name="service_name"> for {field("service_name")}</IfField>
        <IfField name="expert_name"> with {field("expert_name")}</IfField>. Open the invitation to say
        yes or no.
      </Body>

      <DetailCard
        rows={[
          ["Session", field("service_name")],
          ["Expert", field("expert_name")],
          ["Date", field("booking_date")],
        ]}
      />

      <IfField name="action_url">
        <Cta href={field("action_url")}>See the Invitation</Cta>
      </IfField>

      <Small>
        SeeMyHealth is an app for looking after your health, booking experts and keeping your people
        close. This invitation is made just for you, so please don't forward it.
      </Small>
      <Small>Not expecting this? You can safely ignore it. Nothing happens unless you say yes.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
