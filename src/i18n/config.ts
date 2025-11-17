import { LangType } from '@/types';

export type Locale = (typeof locales)[number];

export const locales = [
  'en-US',
  'zh-HK',
  'ja-JP',
  'ko-KR',
  'vi-VN',
  'ru-RU',
  'de-DE',
  'fr-FR',
  'es-ES',
  'pt-PT'
] as LangType[];
export const defaultLocale: Locale = 'en-US';
