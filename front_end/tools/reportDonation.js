import { YEAR_END_GIFT_VARIANT_COOKIE, YEAR_END_GIFT_VARIANT_FIELD } from './yearEndGiftExperiment';

const pushEvent = (event, details) => {
   window.dataLayer = window.dataLayer || [];
   window.dataLayer.push({ event, ...details });
};

const reportOnce = (event, key, details, storageName) => {
   try {
      const storage = window[storageName];
      if (storage.getItem(key)) return;
      storage.setItem(key, '1');
   } catch (e) {}
   pushEvent(event, details);
};

// Tells Google Tag Manager about a gift, once per gift even if the page is reloaded.
// A trigger on the custom event "donation" in Tag Manager can read these fields.
export const reportDonation = (id, details) =>
   reportOnce('donation', `donation-reported-${id}`, { currency: 'USD', transaction_id: id, ...details }, 'sessionStorage');

export const reportYearEndGiftExposure = (variant) =>
   reportOnce('year_end_gift_exposure', `${YEAR_END_GIFT_VARIANT_COOKIE}-exposure-${variant}`, {
      [YEAR_END_GIFT_VARIANT_FIELD]: variant,
   }, 'localStorage');

export const reportYearEndGiftPaid = (id, variant, { amount, currency }) =>
   reportOnce('year_end_gift_paid', `year-end-gift-paid-${id}`, {
      [YEAR_END_GIFT_VARIANT_FIELD]: variant,
      currency,
      transaction_id: id,
      value: amount / 100,
   }, 'localStorage');

// The fields for a Givebutter gift. The amount is in dollars, as Givebutter sends it.
export const givebutterDonation = ({ dollars, frequency, campaign }) => ({
   donation_source: 'givebutter',
   ...(Number.isFinite(dollars) && dollars > 0 ? { value: dollars } : {}),
   donation_frequency: frequency || 'once',
   donation_campaign: campaign || '',
});
