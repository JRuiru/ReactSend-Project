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

/**
 * password_reset: somebody asked, from either app's sign-in screen, for the link that sets a new
 * password. Sent only to an address whose account signs in with a password; the link is Firebase's
 * hosted reset page (action_url, and reset_url for the paste-instead line).
 */
export default function PasswordResetEmail() {
  return (
    <TransactionalLayout preview="Here's the link to choose a new password.">
      <Eyebrow>Reset your password</Eyebrow>
      <Heading>Reset Your Password</Heading>
      <Greeting />
      <Body>
        Someone asked to reset your SeeMyHealth password, so here's the button to choose a new one.
      </Body>

      <Cta href={field("action_url")}>Reset Password</Cta>

      <Small>
        Button not working? Paste this into your browser instead:
        <br />
        <Link href={field("reset_url")} style={{ color: "#a3a3a3", wordBreak: "break-all" }}>
          {field("reset_url")}
        </Link>
      </Small>
      <Small>If this wasn't you, you can ignore this email and your password stays the same.</Small>

      <SignOff />
    </TransactionalLayout>
  );
}
