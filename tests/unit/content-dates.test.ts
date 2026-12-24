import { describe, expect, it } from "vitest";
import { parseContentDate } from "@/lib/content/markdown";

describe("parseContentDate", () => {
  it("normalizes human-readable dates to UTC ISO-8601", () => {
    expect(parseContentDate("April 21, 2026")).toBe(
      "2026-04-21T00:00:00.000Z"
    );
    expect(parseContentDate("April 1, 2026")).toBe("2026-04-01T00:00:00.000Z");
  });

  it("keeps ISO dates and timestamps valid", () => {
    expect(parseContentDate("2026-04-21")).toBe("2026-04-21T00:00:00.000Z");
    expect(parseContentDate("2026-04-21T10:30:00.000Z")).toBe(
      "2026-04-21T10:30:00.000Z"
    );
  });

  it("throws loudly on empty or unparseable dates", () => {
    expect(() => parseContentDate("")).toThrow(/expected a non-empty date/);
    expect(() => parseContentDate("not a date")).toThrow(/not a parseable date/);
  });
});
