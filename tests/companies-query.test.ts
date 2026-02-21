import { describe, expect, it } from "vitest";
import {
  CompaniesQueryValidationError,
  parseCompaniesQuery,
} from "../lib/companies/query";

describe("parseCompaniesQuery", () => {
  it("parses valid query values", () => {
    const result = parseCompaniesQuery({ search: "OKEA", limit: "5" });

    expect(result).toEqual({ search: "OKEA", limit: 5 });
  });

  it("normalizes array-based search values", () => {
    const result = parseCompaniesQuery({ search: ["  atria  "] });

    expect(result).toEqual({ search: "atria", limit: undefined });
  });

  it("throws on invalid limit values", () => {
    expect(() => parseCompaniesQuery({ limit: "invalid" })).toThrowError(
      CompaniesQueryValidationError
    );
  });
});
