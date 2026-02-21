import { headers } from "next/headers";
import { getDictionary, resolveLocale } from "../lib/i18n";

export default async function Loading() {
  const requestHeaders = await headers();
  const locale = resolveLocale({
    headerLocale: requestHeaders.get("x-locale") ?? undefined,
    acceptLanguageHeader: requestHeaders.get("accept-language"),
  });
  const dictionary = getDictionary(locale);

  return (
    <main className="page">
      <section className="company-panel">
        <p className="company-list__empty" role="status">
          {dictionary.loadingCompanies}
        </p>
      </section>
    </main>
  );
}
