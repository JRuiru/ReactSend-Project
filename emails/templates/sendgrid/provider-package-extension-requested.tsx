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
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/** PROVIDER_PACKAGE_EXTENSION_REQUESTED: a client asked the expert for more time on a package. */
export default function ProviderPackageExtensionRequestedEmail() {
  return (
    <TransactionalLayout preview={`${field("client_name")} asked for more time on their package`} title="For Experts">
      <Eyebrow>Package</Eyebrow>
      <Heading>A Request for More Time</Heading>
      <Greeting />
      <Body>
        {field("client_name")} would like a little longer to use their package. Say yes or no in the app,
        and they'll hear your answer.
      </Body>

      <DetailCard
        rows={[
          ["Client", field("client_name")],
          ["Package", field("service_name")],
          ["Extra days", field("days")],
          ["Ends", field("expires_on")],
        ]}
      />

      <IfField name="action_url">
        <Cta href={field("action_url")}>Answer</Cta>
      </IfField>

      <SignOff />
    </TransactionalLayout>
  );
}
