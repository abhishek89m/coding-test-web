import en from "./messages/en.json";
import sv from "./messages/sv.json";

const dictionaries = {
  en,
  sv,
} as const;

export type Locale = keyof typeof dictionaries;

export type Dictionary = (typeof dictionaries)["en"];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE_NAME = "lang";

export function isLocale(value: string): value is Locale {
  return Object.prototype.hasOwnProperty.call(dictionaries, value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

function getFirstParamValue(value?: string | string[]): string | undefined {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

export function parseLocale(value?: string | string[] | null): Locale | undefined {
  const requestedLocale = getFirstParamValue(value ?? undefined)?.trim().toLowerCase();

  if (requestedLocale && isLocale(requestedLocale)) {
    return requestedLocale;
  }

  return undefined;
}

function getLocaleFromAcceptLanguage(
  acceptLanguageHeader?: string | null
): Locale | undefined {
  if (acceptLanguageHeader) {
    const browserLocales = acceptLanguageHeader
      .split(",")
      .map((entry) => entry.trim().split(";")[0]?.slice(0, 2).toLowerCase())
      .filter((entry): entry is string => Boolean(entry));

    const matchedLocale = browserLocales.find(isLocale);
    if (matchedLocale) {
      return matchedLocale;
    }
  }

  return undefined;
}

interface ResolveLocaleOptions {
  queryLocale?: string | string[] | null;
  headerLocale?: string | string[] | null;
  cookieLocale?: string | string[] | null;
  acceptLanguageHeader?: string | null;
}

export function resolveLocale(options: ResolveLocaleOptions): Locale {
  const queryLocale = parseLocale(options.queryLocale);
  if (queryLocale) {
    return queryLocale;
  }

  const headerLocale = parseLocale(options.headerLocale);
  if (headerLocale) {
    return headerLocale;
  }

  const cookieLocale = parseLocale(options.cookieLocale);
  if (cookieLocale) {
    return cookieLocale;
  }

  const browserLocale = getLocaleFromAcceptLanguage(options.acceptLanguageHeader);
  if (browserLocale) {
    return browserLocale;
  }

  return DEFAULT_LOCALE;
}

export function formatDictionaryMessage(
  template: string,
  values: Record<string, string>
): string {
  return Object.entries(values).reduce((result, [key, value]) => {
    return result.replaceAll(`{${key}}`, value);
  }, template);
}

export function formatResultsCountMessage(
  dictionary: Dictionary,
  count: number
): string {
  const template =
    count === 1 ? dictionary.resultsCountOne : dictionary.resultsCountOther;

  return formatDictionaryMessage(template, { count: String(count) });
}
