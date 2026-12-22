import type { Locale } from '@/i18n';

export type Localized<T = string> = Record<Locale, T>;

export interface CareerHighlight {
  title: Localized;
  period?: Localized;
  text: Localized;
}

export interface CareerEntry {
  role: Localized;
  organization: Localized;
  period: Localized;
  highlights?: CareerHighlight[];
}
