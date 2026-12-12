/**
 * The contact form only appears when it can actually deliver mail.
 * Delivery uses the Resend HTTP API (no SDK dependency).
 */
export const contactFormConfig = {
  enabled:
    process.env.CONTACT_FORM_ENABLED === "true" &&
    Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL),
  apiKey: process.env.RESEND_API_KEY ?? "",
  to: process.env.CONTACT_TO_EMAIL ?? "",
  from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
};
