'use server';

import { cookies, headers } from 'next/headers';

import { defaultLocale, Locale, locales } from '@/i18n/config';

// In this example the locale is read from a cookie. You could alternatively
// also read it from a database, backend service, or any other source.
const COOKIE_NAME = 'NEXT_LOCALE';

export async function getUserLocale() {
  const locale = (await cookies()).get(COOKIE_NAME)?.value;
  if (locale) return locale;
  const acceptLanguage = (await headers()).get('accept-language');
  const parsedLocale = acceptLanguage?.split(',')[0].split('-')[0] as Locale;
  return locales.includes(parsedLocale) ? parsedLocale : defaultLocale;
}
export async function getLocale() {
  return (await cookies()).get(COOKIE_NAME)?.value || defaultLocale;
}

export async function setLocale(locale: Locale) {
  (await cookies()).set(COOKIE_NAME, locale);
}
