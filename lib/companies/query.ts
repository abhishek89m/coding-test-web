import { z } from "zod";

const searchQuerySchema = z.preprocess((value) => {
  const rawValue = Array.isArray(value) ? value[0] : value;

  if (typeof rawValue !== "string") {
    return undefined;
  }

  const normalizedValue = rawValue.trim();
  return normalizedValue.length ? normalizedValue : undefined;
}, z.string().optional());

const limitQuerySchema = z.preprocess((value) => {
  return Array.isArray(value) ? value[0] : value;
}, z.coerce.number().int().positive().max(100).optional());

const companiesQuerySchema = z.object({
  search: searchQuerySchema,
  limit: limitQuerySchema,
});

export type CompaniesQuery = z.infer<typeof companiesQuerySchema>;

export class CompaniesQueryValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CompaniesQueryValidationError";
  }
}

export function parseCompaniesQuery(query: unknown): CompaniesQuery {
  const parsedQuery = companiesQuerySchema.safeParse(query);

  if (parsedQuery.success) {
    return parsedQuery.data;
  }

  const issueMessage = parsedQuery.error.issues[0]?.message ?? "Invalid query";
  throw new CompaniesQueryValidationError(issueMessage);
}
