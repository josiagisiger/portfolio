import type { Locale } from '../i18n/routes';
import type { SiteContent } from './types';
import en from './en';
import de from './de';

const content: Record<Locale, SiteContent> = { en, de };

export const getContent = (lang: Locale): SiteContent => content[lang];

/** Age on the day of the build; the page script keeps it current afterwards. */
export const BIRTHDAY = '2004-11-24';
export function ageOn(date: Date, birthday = BIRTHDAY): number {
  const born = new Date(birthday);
  const age = date.getFullYear() - born.getFullYear();
  const beforeBirthday =
    date.getMonth() < born.getMonth() || (date.getMonth() === born.getMonth() && date.getDate() < born.getDate());
  return beforeBirthday ? age - 1 : age;
}
