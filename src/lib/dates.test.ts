import { describe, expect, it } from "vitest";
import { formatDates, formatResumeDates } from "@/lib/dates";

describe("formatDates", () => {
  it("formats an ended range as month-year to month-year", () => {
    expect(formatDates({ start: "2024-06", end: "2026-04" })).toBe("Jun 2024 – Apr 2026");
  });

  it("ends an ongoing range with Present", () => {
    expect(formatDates({ start: "2026-08", end: null })).toBe("Aug 2026 – Present");
  });

  it("shows a single month once when start equals end", () => {
    expect(formatDates({ start: "2026-11", end: "2026-11" })).toBe("Nov 2026");
  });
});

describe("formatResumeDates", () => {
  it("joins an ended range with an ASCII hyphen", () => {
    expect(formatResumeDates({ start: "2024-06", end: "2026-04" })).toBe("Jun 2024 - Apr 2026");
  });

  it("ends an ongoing range with Present", () => {
    expect(formatResumeDates({ start: "2026-08", end: null })).toBe("Aug 2026 - Present");
  });

  it("shows a single month once when start equals end", () => {
    expect(formatResumeDates({ start: "2026-11", end: "2026-11" })).toBe("Nov 2026");
  });
});
