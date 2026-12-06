import { Img, Section } from "@react-email/components";
import * as React from "react";
import { IMAGES } from "../../components/links";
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

/**
 * CLIENT_DEVICE_COMPLETE_SET: a week after somebody's first pairing, the devices they don't have yet
 * (one or two), and their store discount when they hold an unused one. Never sent when nothing is
 * missing, so device_1 always has a value; device_2 and the discount may be blank. The names are the
 * store's (cmh-golang device_emails.go setDevices), so each picks its photo by name. action_url is the
 * store's shop page.
 */
export default function DeviceCompleteSetEmail() {
  return (
    <TransactionalLayout preview="One device sees part of the picture. Here's what fills in the rest.">
      <Eyebrow>Complete your set</Eyebrow>
      <Heading>See the Whole Picture</Heading>
      <Greeting />
      <Body>
        A week in, and your device is settling into your days. Each one sees a different part of the
        picture, and the app puts them side by side. Here's what would fill in the rest.
      </Body>

      <DevicePhoto slot="1" />
      <DetailCard rows={[[field("device_1_name"), field("device_1_blurb")]]} />
      <Cta href={field("device_1_url")}>Meet {field("device_1_name")}</Cta>

      <IfField name="device_2_name">
        <DevicePhoto slot="2" />
        <DetailCard rows={[[field("device_2_name"), field("device_2_blurb")]]} />
        <Cta href={field("device_2_url")}>Meet {field("device_2_name")}</Cta>
      </IfField>

      <IfField name="discount_code">
        <Body>
          Your Premium store discount is still waiting: use {field("discount_code")} at checkout, or follow
          the link and it's already on your cart.
        </Body>
        <Cta href={field("discount_url")}>Shop With Your Discount</Cta>
      </IfField>

      <Small>
        Everything pairs with the same app, and your data stays yours.{" "}
        <IfField name="action_url">
          <a href={field("action_url")} style={link}>
            See the whole range
          </a>
        </IfField>
      </Small>

      <SignOff />
    </TransactionalLayout>
  );
}

/** The device's photo, chosen by the store name the backend sends (nothing for a name it doesn't know). */
const DevicePhoto = ({ slot }: { slot: "1" | "2" }) => {
  const byName: Array<[string, { src: string; alt: string }]> = [
    ["Ring One", IMAGES.ring],
    ["The Scale", IMAGES.scale],
    ["BP Monitor", IMAGES.bp],
    ["Hydra One", IMAGES.hydra],
    ["Hema One", IMAGES.hema],
  ];
  return (
    <>
      {byName.map(([name, img]) => (
        <React.Fragment key={name}>
          {`{{#equals device_${slot}_name "${name}"}}`}
          <Section style={photoWrap}>
            <Img src={img.src} width="240" height="300" alt={img.alt} style={photo} />
          </Section>
          {"{{/equals}}"}
        </React.Fragment>
      ))}
    </>
  );
};

const photoWrap = { textAlign: "center" as const, margin: "8px 0 0 0" };
const photo = {
  display: "inline-block" as const,
  borderRadius: "12px",
  backgroundColor: "#141414",
  width: "240px",
  height: "auto",
};
const link = { color: "#a3a3a3", textDecoration: "underline" };
