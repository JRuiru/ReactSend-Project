/**
 * Every address an email links to, and the image library, in one place.
 *
 * Website pages are checked against seemyhealth.ai (seemyhealth-site/src/pages). In-app destinations
 * are https://links.seemyhealth.ai/… paths from cmh-golang's link-paths.json, never a custom scheme.
 */

export const SITE = "https://seemyhealth.ai";
export const LINKS = "https://links.seemyhealth.ai";
export const SUPPORT_EMAIL = "support@seemyhealth.ai";

/**
 * TODO(app store): neither app is released, so the real listings are unknown. seemyhealth.ai's
 * /download/ios and /download/android redirect to /app today and to the store once
 * seemyhealth-site/src/data/app-stores.ts holds the listing URLs, so these never need changing.
 * Swap them for the listing URLs only if the site redirect is ever removed.
 */
export const APP_STORE_URL = `${SITE}/download/ios`;
export const GOOGLE_PLAY_URL = `${SITE}/download/android`;

export const PAGES = {
  shop: `${SITE}/shop`,
  app: `${SITE}/app`,
  support: `${SITE}/support`,
  setup: `${SITE}/support/setup`,
  reviews: `${SITE}/reviews`,
  warranty: `${SITE}/warranty`,
  shipping: `${SITE}/shipping`,
  privacy: `${SITE}/privacy`,
  terms: `${SITE}/terms`,
};

/** Cloudflare Images (account NnC2JvU8j4bgBbmedVhjJg), the `public` variant. */
const CDN = "https://imagedelivery.net/NnC2JvU8j4bgBbmedVhjJg";
export const image = (id: string) => `${CDN}/${id}/public`;

/** The images the shared blocks use, with their real pixel sizes (so width/height keep the ratio). */
export const IMAGES = {
  logo: { src: image("logo"), width: 768, height: 768 },
  ring: { src: image("ring-gold-portrait-email"), width: 614, height: 768, alt: "Ring One in Aurora Gold, worn on a finger" },
  scale: { src: image("scale-black-nutritionist"), width: 614, height: 768, alt: "The Scale on a wooden floor" },
  bp: { src: image("bp-breakfast-reading"), width: 613, height: 768, alt: "Taking a reading with the BP Monitor at the breakfast table" },
  hydra: { src: image("bottle-black-bedside"), width: 603, height: 768, alt: "Hydra One on a bedside table" },
  hema: { src: image("hema-black-hand-v2"), width: 614, height: 768, alt: "Hema One showing a result in someone's hand" },
  app: { src: image("app-hero-triple-phones"), width: 1024, height: 768, alt: "The SeeMyHealth app on three phones" },
} as const;

export type DeviceKey = "ring" | "scale" | "bp" | "hydra" | "hema";

/** The devices, named and described as seemyhealth.ai's product pages name them. */
export const DEVICES: Record<DeviceKey, { name: string; line: string; url: string }> = {
  ring: {
    name: "Ring One",
    line: "Sleep, heart rate and movement, day and night, without a screen to check.",
    url: `${SITE}/products/ring-one`,
  },
  scale: {
    name: "The Scale",
    line: "Weight and body composition from one step, for everyone in the house.",
    url: `${SITE}/products/scale`,
  },
  bp: {
    name: "BP Monitor",
    line: "Blood pressure and pulse at home, saved to your history on their own.",
    url: `${SITE}/products/bp-monitor`,
  },
  hydra: {
    name: "Hydra One",
    line: "A bottle that notices every sip and lights up as your day fills.",
    url: `${SITE}/products/hydra-one`,
  },
  hema: {
    name: "Hema One",
    line: "Cholesterol, glucose, haemoglobin and uric acid from a fingertip drop.",
    url: `${SITE}/products/hema-one`,
  },
};

/** Tags a website link so the shop can tell which email sent somebody. */
export const tagged = (url: string, source: "sendgrid" | "klaviyo" | "shopify", content: string) =>
  `${url}${url.includes("?") ? "&" : "?"}utm_source=${source}&utm_medium=email&utm_content=${content}`;
