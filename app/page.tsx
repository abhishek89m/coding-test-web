import { CompanyList } from "./components/company-list";
import { LanguageSelector } from "./components/language-selector";
import { getTrendingCompanies } from "../lib/companies/repository";
import {
  formatResultsCountMessage,
  getDictionary,
  resolveLocale,
  type Locale,
} from "../lib/i18n";
import { headers } from "next/headers";
import Link from "next/link";

interface HomePageProps {
  searchParams?: Promise<{
    search?: string | string[];
    lang?: string | string[];
  }>;
}

function getFirstParamValue(value?: string | string[]): string {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
}

function normalizeSearch(value: string): string {
  return value.trim();
}

function buildPageHref(search: string, locale: Locale): string {
  const params = new URLSearchParams();
  params.set("lang", locale);

  if (search) {
    params.set("search", search);
  }

  return `/?${params.toString()}`;
}

export default async function Home({ searchParams }: HomePageProps) {
  const resolvedSearchParams = (await searchParams) ?? {};
  const requestHeaders = await headers();
  const search = normalizeSearch(getFirstParamValue(resolvedSearchParams.search));
  const localeHint = requestHeaders.get("x-locale");
  const locale = resolveLocale({
    queryLocale: resolvedSearchParams.lang,
    headerLocale: localeHint ?? undefined,
    acceptLanguageHeader: requestHeaders.get("accept-language"),
  });

  const locales: Locale[] = ["en", "sv"];
  const dictionary = getDictionary(locale);
  const localeDisplayNames: Record<Locale, string> = {
    en: dictionary.languageEnglish,
    sv: dictionary.languageSwedish,
  };
  const languageOptions = locales.map((nextLocale) => ({
    href: buildPageHref(search, nextLocale),
    isActive: nextLocale === locale,
    label: localeDisplayNames[nextLocale],
    locale: nextLocale,
  }));
  const companies = await getTrendingCompanies({ search });
  const resultsLabel = formatResultsCountMessage(dictionary, companies.length);

  return (
    <main className="page">
      <section className="company-panel" aria-labelledby="companies-title">
        <header className="company-panel__header">
          <div className="company-panel__title-group">
            <h1 className="company-panel__title" id="companies-title">
              {dictionary.trendingCompanies}
            </h1>
            <p className="company-panel__results" aria-live="polite">
              {resultsLabel}
            </p>
          </div>
          <LanguageSelector
            currentCode={locale.toUpperCase()}
            label={dictionary.languageLabel}
            options={languageOptions}
          />
          <noscript>
            <nav
              aria-label={dictionary.languageLabel}
              className="company-panel__noscript-locales"
            >
              {languageOptions.map((option) => (
                <a
                  aria-current={option.isActive ? "page" : undefined}
                  className={`company-panel__noscript-locale-option${
                    option.isActive ? " company-panel__noscript-locale-option--active" : ""
                  }`}
                  href={option.href}
                  key={`noscript-${option.locale}`}
                >
                  {option.label}
                </a>
              ))}
            </nav>
          </noscript>
        </header>
        <div className="company-panel__search-row">
          <form className="company-panel__search" action="/" role="search">
            <label className="sr-only" htmlFor="search">
              {dictionary.searchCompanies}
            </label>
            <input
              className="company-panel__search-input"
              id="search"
              name="search"
              type="search"
              placeholder={dictionary.searchPlaceholder}
              defaultValue={search}
            />
            <input type="hidden" name="lang" value={locale} />
            <div className="company-panel__search-actions">
              <button className="company-panel__search-button" type="submit">
                {dictionary.searchButton}
              </button>
              {search ? (
                <Link className="company-panel__search-reset" href={buildPageHref("", locale)}>
                  {dictionary.searchReset}
                </Link>
              ) : (
                <span
                  className="company-panel__search-reset company-panel__search-reset--inactive"
                  aria-hidden="true"
                >
                  {dictionary.searchReset}
                </span>
              )}
            </div>
          </form>
        </div>
        <CompanyList
          companies={companies}
          emptyStateText={dictionary.noCompaniesFound}
          listAriaLabel={dictionary.companiesListAriaLabel}
          openProfileLabelTemplate={dictionary.openProfileInNewTab}
          locale={locale}
        />
      </section>
    </main>
  );
}
