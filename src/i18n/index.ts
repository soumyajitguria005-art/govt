import { bn } from './bn';
import { en, TranslationDictionary, TranslationKey } from './en';

export type Language = 'en' | 'bn';

export interface LocalizedText {
  en: string;
  bn: string;
}

export interface LocalizedList {
  en: string[];
  bn: string[];
}

export const translations: Record<Language, TranslationDictionary> = {
  en,
  bn,
};

export type { TranslationDictionary, TranslationKey };

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function localizeDigits(value: string | number, language: Language): string {
  const str = String(value);
  if (language !== 'bn') return str;
  return str.replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)] ?? digit);
}

export function getText(text: LocalizedText, language: Language): string {
  return text[language];
}

export function getList(list: LocalizedList, language: Language): string[] {
  return list[language];
}
