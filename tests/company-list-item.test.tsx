import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CompanyListItem } from "../app/components/company-list-item";
import { companiesData } from "../lib/companies/data";

describe("CompanyListItem", () => {
  it("renders company name and accessibility label", () => {
    const company = companiesData[0];
    const html = renderToStaticMarkup(
      <ul>
        <CompanyListItem
          company={company}
          openProfileLabelTemplate="Open {name} profile in a new tab"
          locale="en"
        />
      </ul>
    );

    expect(html).toContain("OKEA");
    expect(html).toContain("Open OKEA profile in a new tab");
    expect(html).toContain(company.infoUrl);
  });

  it("marks English description language when Swedish locale is active", () => {
    const company = companiesData[0];
    const html = renderToStaticMarkup(
      <ul>
        <CompanyListItem
          company={company}
          openProfileLabelTemplate="Open {name} profile in a new tab"
          locale="sv"
        />
      </ul>
    );

    expect(html).toContain('class="company-list-item__description" lang="en"');
  });
});
