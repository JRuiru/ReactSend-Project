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

/** CLIENT_CENTRE_TERMS_UPDATED: a centre changed a document the client signed (consent form, waiver or terms). */
export default function CentreTermsUpdatedEmail() {
  return (
    <TransactionalLayout preview="A centre you've visited has updated a document you signed.">
      <Eyebrow>Updated terms</Eyebrow>
      <Heading>A Centre Has Updated Its Terms</Heading>
      <Body>
        {"{{#if centre_name}}"}{field("centre_name")} has{"{{else}}"}A centre you've visited has{"{{/if}}"}{" "}
        updated a document you signed.
      </Body>

      <IfField name="document_title">
        <DetailCard rows={[["Document", field("document_title")]]} />
      </IfField>

      <IfField name="terms_sentence">
        <Body>{field("terms_sentence")}.</Body>
      </IfField>

      <IfField name="action_url">
        <Cta href={field("action_url")}>Read It</Cta>
      </IfField>

      <Small>Every form and set of terms you've signed is in the app, so you can read your copy any time.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
