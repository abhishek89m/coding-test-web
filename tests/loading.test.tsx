import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

const headersMock = vi.fn();

vi.mock("next/headers", () => ({
  headers: headersMock,
}));

describe("Loading", () => {
  afterEach(() => {
    headersMock.mockReset();
    vi.resetModules();
  });

  it("renders Swedish loading copy when locale hint is Swedish", async () => {
    headersMock.mockReturnValue(
      new Headers([
        ["x-locale", "sv"],
        ["accept-language", "en-US,en;q=0.9"],
      ])
    );

    const { default: Loading } = await import("../app/loading");
    const html = renderToStaticMarkup(await Loading());

    expect(html).toContain("Laddar trendande bolag...");
  });
});
