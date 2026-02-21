import { companiesData } from "./data";
import type { Company } from "./types";

const DEFAULT_LIMIT = 20;

export interface GetTrendingCompaniesOptions {
  search?: string;
  limit?: number;
}

function normalizeSearch(search: string): string {
  return search.trim().toLowerCase();
}

function matchesSearch(company: Company, search: string): boolean {
  if (!search) {
    return true;
  }

  const haystack = [
    company.displayName,
    company.companyName,
    company.companyTicker,
    company.description,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(search);
}

export async function getTrendingCompanies(
  options: GetTrendingCompaniesOptions = {}
): Promise<Company[]> {
  const search = options.search ? normalizeSearch(options.search) : "";
  const limit =
    typeof options.limit === "number" && options.limit > 0
      ? options.limit
      : DEFAULT_LIMIT;

  return companiesData
    .filter((company) => matchesSearch(company, search))
    .slice(0, limit);
}
