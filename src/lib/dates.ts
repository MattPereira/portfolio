import type { DateRange } from "@/content/types";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatYearMonth(yearMonth: string): string {
  const [year, month] = yearMonth.split("-");
  return `${months[Number(month) - 1]} ${year}`;
}

/**
 * A Role's or Credential's dates as shown in its tag, e.g. `Jun 2024 – Apr 2026`,
 * `Aug 2026 – Present`, or `Nov 2026` when it starts and ends in the same month.
 */
export function formatDates({ start, end }: DateRange): string {
  if (start === end) return formatYearMonth(start);
  return `${formatYearMonth(start)} – ${end === null ? "Present" : formatYearMonth(end)}`;
}
