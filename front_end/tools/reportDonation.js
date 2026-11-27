// Tells Google Tag Manager about a gift, once per gift even if the page is reloaded.
// A trigger on the custom event "donation" in Tag Manager can read these fields.
export const reportDonation = (id, details) => {
   const key = `donation-reported-${id}`;
   try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
   } catch (e) {}
   window.dataLayer = window.dataLayer || [];
   window.dataLayer.push({ event: 'donation', currency: 'USD', transaction_id: id, ...details });
};

// The fields for a Givebutter gift. The amount is in dollars, as Givebutter sends it.
export const givebutterDonation = ({ dollars, frequency, campaign }) => ({
   donation_source: 'givebutter',
   ...(Number.isFinite(dollars) && dollars > 0 ? { value: dollars } : {}),
   donation_frequency: frequency || 'once',
   donation_campaign: campaign || '',
});
