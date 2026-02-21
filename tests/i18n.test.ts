import { describe, expect, it } from "vitest";
import { parseLocale, resolveLocale } from "../lib/i18n";

describe("resolveLocale", () => {
  it("prioritizes a valid query locale over all other sources", () => {
    const locale = resolveLocale({
      queryLocale: "sv",
      headerLocale: "en",
      cookieLocale: "en",
      acceptLanguageHeader: "en-US,en;q=0.9",
    });

    expect(locale).toBe("sv");
  });

  it("ignores invalid query locale and falls back to header locale", () => {
    const locale = resolveLocale({
      queryLocale: "invalid",
      headerLocale: "sv",
      cookieLocale: "en",
      acceptLanguageHeader: "en-US,en;q=0.9",
    });

    expect(locale).toBe("sv");
  });

  it("falls back to cookie locale when query and header locales are invalid", () => {
    const locale = resolveLocale({
      queryLocale: "invalid",
      headerLocale: "de",
      cookieLocale: "sv",
      acceptLanguageHeader: "en-US,en;q=0.9",
    });

    expect(locale).toBe("sv");
  });

  it("falls back to accept-language when explicit locales are unavailable", () => {
    const locale = resolveLocale({
      acceptLanguageHeader: "sv-SE,sv;q=0.9,en;q=0.8",
    });

    expect(locale).toBe("sv");
  });

  it("rejects prototype keys as invalid locales", () => {
    expect(parseLocale("__proto__")).toBeUndefined();
    expect(parseLocale("constructor")).toBeUndefined();
  });
});
