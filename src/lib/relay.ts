/**
 * The `x-challenge` header every form sends to the SSP relay (/v1/contact and /v1/ticket).
 *
 * The relay refuses a challenge shorter than 10 characters or longer than 1000 with
 * "Invalid challenge". The forms used to send 'ssp', three characters, so from relay
 * v1.11.0 on every contact, enterprise and support message from this site was refused.
 */
export const RELAY_FORM_CHALLENGE = 'sspwallet.io-form'
