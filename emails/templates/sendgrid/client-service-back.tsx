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

/** CLIENT_SERVICE_BACK: a service the client asked about ("Tell me when it's back") is offered again at the centre. */
export default function ServiceBackEmail() {
  return (
    <TransactionalLayout preview="A service you asked about is back.">
      <Eyebrow>It's back</Eyebrow>
      <Heading>A Service You Wanted Is Back</Heading>
      <Body>
        Good news.{" "}
        {"{{#if service_name}}"}{field("service_name")} is{"{{else}}"}A service you asked about is{"{{/if}}"}{" "}
        offered again<IfField name="centre_name"> at {field("centre_name")}</IfField>. You asked us to tell
        you, so here we are.
      </Body>

      <IfField name="action_url">
        <Cta href={field("action_url")}>Take a Look</Cta>
      </IfField>

      <SignOff />
    </TransactionalLayout>
  );
}
