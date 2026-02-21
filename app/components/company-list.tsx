import type { Company } from "../../lib/companies/types";
import type { Locale } from "../../lib/i18n";
import { CompanyListItem } from "./company-list-item";

interface CompanyListProps {
  companies: Company[];
  emptyStateText: string;
  listAriaLabel: string;
  openProfileLabelTemplate: string;
  locale: Locale;
}

export function CompanyList({
  companies,
  emptyStateText,
  listAriaLabel,
  openProfileLabelTemplate,
  locale,
}: CompanyListProps) {
  if (companies.length === 0) {
    return (
      <p className="company-list__empty" role="status">
        {emptyStateText}
      </p>
    );
  }

  return (
    <ul className="company-list" aria-label={listAriaLabel}>
      {companies.map((company) => (
        <CompanyListItem
          key={company.companyId}
          company={company}
          openProfileLabelTemplate={openProfileLabelTemplate}
          locale={locale}
        />
      ))}
    </ul>
  );
}
