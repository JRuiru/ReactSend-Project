/**
 * Klaviyo template tags, written once. React escapes quotes in text and attributes (' becomes
 * &#x27;), so the deployed HTML is passed through `unescapeKlaviyoTags` (scripts/klaviyo-tags.ts)
 * before it reaches Klaviyo; without that, a tag with a quoted argument renders blank or errors.
 */

/**
 * "Hi Lina," from the profile's first name, or a plain "Hi," when it has none: never a stand-in such
 * as "there", the same rule as the SendGrid emails' Greeting.
 */
export const hiFirstName = () => `Hi{% if person.first_name %} {{ person.first_name }}{% endif %},`;

/**
 * A unique Klaviyo coupon code. `name` must be the name of a coupon set up in Klaviyo (Content >
 * Coupons), connected to Shopify, or the tag renders nothing.
 *
 * TODO(klaviyo coupons): confirm these names match the coupons in the Klaviyo account before deploy.
 */
export const COUPONS = {
  welcome: "WELCOME10",
  crossSell: "COMPLETESET15",
  winback: "WINBACK15",
} as const;
export const coupon = (name: string) => `{% coupon_code '${name}' %}`;

/**
 * The currency an event's prices are in. Shopify's events carry the order's currency; a profile or
 * event without one falls back to the store's (USD, as seemyhealth.ai prices).
 *
 * TODO(klaviyo currency): confirm the property name in a live event's preview (Shopify's "Placed
 * Order" and "Started Checkout" carry `currency`; "Viewed Product" may carry none, hence the default).
 */
export const CURRENCY = "{{ event.extra.currency|default:event.currency|default:'USD' }}";

/** A price from an event with its currency after it ("299.00 USD"), never a hard-coded "$". */
export const money = (expr: string) => `{{ ${expr}|floatformat:2 }} ${CURRENCY}`;

/** Klaviyo's own links and the organisation's details (filled from the account's settings). */
export const UNSUBSCRIBE_URL = "{% unsubscribe_url %}";
export const MANAGE_PREFERENCES_URL = "{% manage_preferences_url %}";
export const ORGANIZATION_NAME = "{{ organization.name|default:'SeeMyHealth' }}";
/**
 * The postal address marketing law asks for. Klaviyo fills it from Account > Settings >
 * Organisation. TODO(postal address): enter the company's registered address there before deploy.
 */
export const ORGANIZATION_ADDRESS = "{{ organization.full_address }}";
