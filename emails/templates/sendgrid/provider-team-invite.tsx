import * as React from "react";
import {
  Body,
  Cta,
  DetailCard,
  Eyebrow,
  Greeting,
  Heading,
  SignOff,
  Small,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/** PROVIDER_TEAM_INVITE: someone at a centre invites a colleague onto its team. */
export default function ProviderTeamInviteEmail() {
  return (
    <TransactionalLayout preview={`You're invited to join ${field("practice_name")}`} title="For Experts">
      <Eyebrow>Team invitation</Eyebrow>
      <Heading>You're Invited to Join {field("practice_name")}</Heading>
      <Greeting />
      <Body>
        {"{{#if invited_by}}"}{field("invited_by")} would like you{"{{else}}"}You're invited{"{{/if}}"} to join
        the team at {field("practice_name")} on SeeMyHealth{"{{#if role_name}}"}, as {field("role_name")}{"{{/if}}"}.
        Accept below and you'll be set up in a couple of minutes.
      </Body>

      <DetailCard
        rows={[
          ["Centre", field("practice_name")],
          ["Role", field("role_name")],
          ["Invited by", field("invited_by")],
          ["Sent to", field("invite_email")],
          ["Expires", field("expires_at")],
        ]}
      />

      <Cta href={field("action_url")}>Accept Invitation</Cta>

      <Small>
        {"{{#if expires_at}}"}This invitation expires on {field("expires_at")}. {"{{/if}}"}Not
        expecting it? You can safely ignore this email, or get in touch and we'll look into it.
      </Small>

      <SignOff />
    </TransactionalLayout>
  );
}
