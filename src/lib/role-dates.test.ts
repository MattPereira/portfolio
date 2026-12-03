import { describe, expect, it } from "vitest";
import { formatRoleDates } from "@/lib/role-dates";

describe("formatRoleDates", () => {
  it("formats an ended Role as a month-year range", () => {
    expect(formatRoleDates({ start: "2024-06", end: "2026-04" })).toBe("Jun 2024 – Apr 2026");
  });

  it("ends a current Role with Present", () => {
    expect(formatRoleDates({ start: "2026-08", end: null })).toBe("Aug 2026 – Present");
  });
});
