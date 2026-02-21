import { truncateDescription } from "../../lib/companies/format";
import type { Company } from "../../lib/companies/types";
import { formatDictionaryMessage, type Locale } from "../../lib/i18n";
import { CompanyLogo } from "./company-logo";

interface CompanyListItemProps {
  company: Company;
  openProfileLabelTemplate: string;
  locale: Locale;
}

export function CompanyListItem({
  company,
  openProfileLabelTemplate,
  locale,
}: CompanyListItemProps) {
  const displayName = (company.displayName || company.companyName).trim();
  const description = truncateDescription(company.description);
  const openProfileLabel = formatDictionaryMessage(openProfileLabelTemplate, {
    name: displayName,
  });
  const descriptionLanguage = locale === "sv" ? "en" : undefined;

  return (
    <li className="company-list__row">
      <a
        className="company-list-item"
        href={company.infoUrl}
        target="_blank"
        rel="noreferrer"
      >
        <CompanyLogo company={company} />
        <span className="company-list-item__content">
          <span className="company-list-item__title">{displayName}</span>
          <span className="company-list-item__description" lang={descriptionLanguage}>
            {description}
          </span>
        </span>
        <span className="company-list-item__external" aria-hidden="true">
          ↗
        </span>
        <span className="sr-only">{openProfileLabel}</span>
      </a>
    </li>
  );
}
