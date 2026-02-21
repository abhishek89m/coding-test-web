import Image from "next/image";
import type { Company } from "../../lib/companies/types";

interface CompanyLogoProps {
  company: Company;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function CompanyLogo({ company }: CompanyLogoProps) {
  const iconUrl = company.iconUrl ?? company.logoLightUrl;
  const displayName = (company.displayName || company.companyName).trim();
  const initials = getInitials(displayName);

  return (
    <div
      className="company-logo"
      style={{ backgroundColor: company.colorSettings.brandColor }}
      aria-hidden="true"
    >
      {iconUrl ? (
        <Image
          alt=""
          className="company-logo__image"
          fill
          sizes="40px"
          src={iconUrl}
        />
      ) : (
        <span className="company-logo__fallback">{initials}</span>
      )}
    </div>
  );
}
