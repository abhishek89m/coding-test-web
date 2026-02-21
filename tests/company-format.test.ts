import { describe, expect, it } from "vitest";
import { truncateDescription } from "../lib/companies/format";

describe("truncateDescription", () => {
  it("normalizes whitespace before rendering", () => {
    const result = truncateDescription("  Alpha    beta \n gamma\t\t delta  ");

    expect(result).toBe("Alpha beta gamma delta");
  });

  it("clips descriptions and appends an ellipsis", () => {
    const result = truncateDescription("abcdefghijklmno", 10);

    expect(result).toBe("abcdefghi...");
  });
});
