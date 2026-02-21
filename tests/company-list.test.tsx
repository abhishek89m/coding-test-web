import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CompanyList } from "../app/components/company-list";
import { companiesData } from "../lib/companies/data";

describe("CompanyList", () => {
  it("renders an empty state when there are no companies", () => {
    const html = renderToStaticMarkup(
      <CompanyList
        companies={[]}
        emptyStateText="No companies matched your search."
        listAriaLabel="Trending companies"
        openProfileLabelTemplate="Open {name} profile in a new tab"
        locale="en"
      />
    );

    expect(html).toContain('role="status"');
    expect(html).toContain("No companies matched your search.");
  });

  it("renders companies when results are available", () => {
    const html = renderToStaticMarkup(
      <CompanyList
        companies={companiesData.slice(0, 1)}
        emptyStateText="No companies matched your search."
        listAriaLabel="Trending companies"
        openProfileLabelTemplate="Open {name} profile in a new tab"
        locale="en"
      />
    );

    expect(html).toContain('aria-label="Trending companies"');
    expect(html).toContain("OKEA");
  });
});
