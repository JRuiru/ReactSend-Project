import { Link } from "@react-email/components";
import * as React from "react";
import {
  Body,
  Cta,
  Eyebrow,
  Greeting,
  Heading,
  SignOff,
  Small,
  TransactionalLayout,
  field,
} from "../../components/Transactional";

/** CLIENT_EMAIL_VERIFICATION: an email and password sign-up confirming the address is theirs. */
export default function EmailVerificationEmail() {
  return (
    <TransactionalLayout preview="One tap to confirm this email is yours.">
      <Eyebrow>Verify your email</Eyebrow>
      <Heading>Verify Your Email</Heading>
      <Greeting />
      <Body>
        Just confirming this address belongs to you. One tap below and you're verified.
      </Body>

      <Cta href={field("action_url")}>Verify Email</Cta>

      <Small>
        Button not working? Paste this into your browser instead:
        <br />
        <Link href={field("verify_url")} style={{ color: "#a3a3a3", wordBreak: "break-all" }}>
          {field("verify_url")}
        </Link>
      </Small>
      <Small>Didn't sign up for SeeMyHealth? You can safely ignore this email.</Small>

      <SignOff />
    </TransactionalLayout>
  );
}
