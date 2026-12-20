import type { DateRangeInput } from "./types";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatYearMonth(yearMonth: string): string {
  const [year, month] = yearMonth.split("-");
  return `${months[Number(month) - 1]} ${year}`;
}

/** Same text as the site's tags (`src/lib/dates.ts`), which this module may not import. */
export function formatDates({ start, end }: DateRangeInput): string {
  if (start === end) return formatYearMonth(start);
  return `${formatYearMonth(start)} – ${end === null ? "Present" : formatYearMonth(end)}`;
}
