// Settings for the giving page (/give). The page and its API route both read from
// here so the page, the summary and the Stripe checkout agree.

// The page opened for the 2026 banquet and now serves Giving Tuesday. New gifts are
// tagged with CAMPAIGN; earlier campaigns stay listed so the staff report, the
// thank-you page and their monthly gifts keep working.
export const CAMPAIGN = 'Giving Tuesday 2026';
export const CAMPAIGNS = ['2026 Banquet', CAMPAIGN];

// Same amounts, in the same order, as the banquet's paper pledge card.
export const GIFT_AMOUNTS = [100000, 50000, 25000, 5000, 1000, 500, 250, 100];

export const GIFT_AMOUNTS_LOW = [10000, 5000, 2500, 500, 100, 50, 25, 10];


export const MONTHLY_OPTIONS = [
   { kind: '50', amount: 50, note: 'cares for one orphan' },
   { kind: '100', amount: 100 },
   { kind: '416', amount: 416, note: 'a 1% share of the goal' },
];

export const FUNDS = [
   { key: 'general', name: 'General Fund', note: 'wherever the need is greatest' },
   { key: 'orphan', name: 'Orphan Sponsorship', note: 'children in Christian foster families' },
   { key: 'bible', name: '2030 Bible Fund', note: 'Bibles and discipleship books' },
   { key: 'construction', name: 'Construction Fund', note: 'church buildings' },
   { key: 'daycare', name: 'DayCare Centers', note: 'meals, tutoring and Bible lessons' },
   { key: 'conferences', name: 'Conferences', note: 'training for pastors and youth leaders' },
];
export const DEFAULT_FUND = 'general';

// The year-end goal on the Giving Tuesday page. Set RAISED_DOLLARS to the amount raised so
// far and the progress bar appears; while it is null the page shows the goal without a bar.
export const GOAL_DOLLARS = 500000;
export const RAISED_DOLLARS = 89330;

// Shown on the Giving Tuesday page once filled in; left out while empty.
export const CHURCH_CAPTION = 'Revival Church, Brest | Building sponsored by First Redeemer Church'; // under the January / Today photos
export const QUESTIONS_CONTACT = { name: 'our office', phone: '(770) 356-3592' };

export const MANAGE_URL = 'byelorussianmission.org/give/manage';

// Stripe's limits for a single charge.
export const MIN_CENTS = 100;
export const MAX_CENTS = 99999900;

export const fundName = (key) => (FUNDS.find((fund) => fund.key === key) || FUNDS[0]).name;

// "1,250.50" or "$500" typed by a guest -> cents. 0 when it isn't a usable amount.
export const toCents = (value) => {
   const number = typeof value === 'number' ? value : Number(String(value || '').replace(/[$,\s]/g, ''));
   if (!Number.isFinite(number) || number <= 0) return 0;
   return Math.round(number * 100);
};

export const matchMonthlyCents = (giftCents) => Math.round(giftCents / 12);

export const formatCents = (cents) => {
   const whole = cents % 100 === 0;
   return (cents / 100).toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: whole ? 0 : 2,
      maximumFractionDigits: whole ? 0 : 2,
   });
};

// Monthly gifts begin one month after the night of the gift (the 31st becomes the
// last day of a shorter month).
export const monthlyStart = (from = new Date()) => {
   const start = new Date(from);
   const day = start.getUTCDate();
   start.setUTCDate(1);
   start.setUTCMonth(start.getUTCMonth() + 1);
   const lastDay = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0)).getUTCDate();
   start.setUTCDate(Math.min(day, lastDay));
   return start;
};

// "December 17", in the mission's own time zone.
export const formatStart = (date) =>
   date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'America/New_York' });

// The one plain summary: what is charged today, what is charged each month, which fund.
// `short` is the one-line form shown above the pay button on Stripe's page.
export const giftSummary = ({ giftCents, monthlyCents, fund, start = monthlyStart() }) => {
   const from = formatStart(start);
   return [
      giftCents
         ? { label: 'Charged today', value: formatCents(giftCents), detail: 'One-time gift' }
         : { label: 'Charged today', value: 'Nothing', detail: `Your first monthly gift is ${from}` },
      monthlyCents
         ? {
              label: 'Charged each month',
              value: formatCents(monthlyCents),
              detail: `Starting ${from}, until you cancel`,
              short: `${formatCents(monthlyCents)} starting ${from}`,
           }
         : { label: 'Charged each month', value: 'Nothing', detail: 'No monthly gift' },
      { label: 'Fund', value: fundName(fund) },
   ];
};
