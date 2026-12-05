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

/** CLIENT_PACKAGE_EXPIRING: sent 30 and 7 days before a session package expires with sessions still left. */
export default function PackageExpiringEmail() {
  return (
    <TransactionalLayout preview="You still have sessions left on your package. Book them before it expires.">
      <Eyebrow>Package expiring</Eyebrow>
      <Heading>Your Sessions Expire Soon</Heading>
      <Body>
        You still have sessions left on your package<IfField name="expert_name"> with{" "}
        {field("expert_name")}</IfField>, and it would be a shame to let them go.
      </Body>

      <DetailCard
        rows={[
          ["Expert", field("expert_name")],
          ["Service", field("service_name")],
          ["Sessions left", field("sessions_left")],
          ["Expires", field("expires_on")],
        ]}
      />

      <IfField name="expires_on">
        <Body>Book them before {field("expires_on")} so none go to waste.</Body>
      </IfField>

      <IfField name="action_url">
        <Cta href={field("action_url")}>Book a Session</Cta>
      </IfField>

      <Small>Need a little longer? You can ask your expert for more time from the package in the app.</Small>
      <SignOff />
    </TransactionalLayout>
  );
}
