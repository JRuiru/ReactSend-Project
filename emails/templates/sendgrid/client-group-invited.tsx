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

/** CLIENT_GROUP_INVITED: a booker invited this client (who has an account) into their group session. */
export default function GroupInvitedEmail() {
  return (
    <TransactionalLayout preview="You're invited to a group session, and your place is paid for.">
      <Eyebrow>You're invited</Eyebrow>
      <Heading>You're Invited to a Group Session</Heading>
      <Greeting />
      <Body>
        {"{{#if booker_name}}"}{field("booker_name")} would{"{{else}}"}Someone would{"{{/if}}"} like you
        to join them<IfField name="service_name"> for {field("service_name")}</IfField>
        <IfField name="expert_name"> with {field("expert_name")}</IfField>, and your place is already
        paid for. All that's left is to say yes.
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

      <Small>Can't make it? Say no from the invitation, so they can ask someone else.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
