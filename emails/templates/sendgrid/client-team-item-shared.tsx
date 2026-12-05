import * as React from "react";
import {
  Body,
  Cta,
  DetailCard,
  Eyebrow,
  Heading,
  IfField,
  SignOff,
  Small,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/** CLIENT_TEAM_ITEM_SHARED: an expert on the client's team shared something (a plan update, an exercise, a goal, a note). */
export default function TeamItemSharedEmail() {
  return (
    <TransactionalLayout preview="Your expert shared something with you.">
      <Eyebrow>From My team</Eyebrow>
      <Heading>Something New From Your Expert</Heading>
      <Body>
        There's something new waiting for you in My team
        <IfField name="expert_name">, from {field("expert_name")}</IfField>. Open it whenever suits you.
      </Body>

      <IfField name="item_title">
        <DetailCard rows={[["Title", field("item_title")]]} />
      </IfField>

      <IfField name="action_url">
        <Cta href={field("action_url")}>Open It</Cta>
      </IfField>

      <SignOff />
    </TransactionalLayout>
  );
}
