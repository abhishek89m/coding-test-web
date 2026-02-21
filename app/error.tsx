"use client";

import { DEFAULT_LOCALE, getDictionary, parseLocale } from "../lib/i18n";

interface GlobalErrorProps {
  error: Error;
  reset: () => void;
}

function resolveClientLocale() {
  const localeFromQuery =
    typeof window === "undefined"
      ? undefined
      : parseLocale(new URLSearchParams(window.location.search).get("lang"));

  if (localeFromQuery) {
    return localeFromQuery;
  }

  const localeFromDocument =
    typeof document === "undefined"
      ? undefined
      : parseLocale(document.documentElement.lang);

  return localeFromDocument ?? DEFAULT_LOCALE;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  if (process.env.NODE_ENV !== "production") {
    console.error(error);
  }

  const dictionary = getDictionary(resolveClientLocale());

  return (
    <main className="page">
      <section className="company-panel">
        <div className="company-list__empty" role="alert">
          <p>{dictionary.errorLoadingCompanies}</p>
          <button className="company-panel__search-button" onClick={reset} type="button">
            {dictionary.tryAgain}
          </button>
        </div>
      </section>
    </main>
  );
}
