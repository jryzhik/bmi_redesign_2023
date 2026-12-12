export const YEAR_END_GIFT_PATH = '/end-of-year-gift';
export const YEAR_END_GIFT_AD_SOURCE = 'google_ads';
export const YEAR_END_GIFT_VARIANT_COOKIE = 'year_end_gift_amounts_2026';
export const YEAR_END_GIFT_VARIANT_FIELD = 'year_end_gift_variant';

export const isYearEndGiftVariant = (value) => value === 'A' || value === 'B';
export const yearEndGiftFormKey = (variant) => `${YEAR_END_GIFT_VARIANT_COOKIE}-${variant}`;
















