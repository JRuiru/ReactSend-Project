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

/** CLIENT_PACKAGE_EXTENSION_ANSWERED: the expert answered a request for more time on a package (granted or declined). */
export default function PackageExtensionAnsweredEmail() {
  return (
    <TransactionalLayout preview="Your expert has answered your request for more time.">
      <Eyebrow>Your package</Eyebrow>
      <Heading>Your Expert Has Answered</Heading>
      <Greeting />
      <Body>You asked for more time on your package, and your expert has answered.</Body>

      <IfField name="headline">
        <Body>{field("headline")}.</Body>
      </IfField>

      <IfField name="action_url">
        <Cta href={field("action_url")}>See Your Package</Cta>
      </IfField>

      <SignOff />
    </TransactionalLayout>
  );
}
