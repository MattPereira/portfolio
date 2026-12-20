const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatYearMonth(yearMonth: string): string {
  const [year, month] = yearMonth.split("-");
  return `${months[Number(month) - 1]} ${year}`;
}

/**
 * A Role's or Credential's dates as shown in its tag, e.g. `Jun 2024 – Apr 2026`,
 * `Aug 2026 – Present`, or `Nov 2026` when it starts and ends in the same month.
 * Takes plain strings, not `@/content/types`, so modules (which may not import content) can share it.
 */
export function formatDates({ start, end }: { start: string; end: string | null }): string {
  if (start === end) return formatYearMonth(start);
  return `${formatYearMonth(start)} – ${end === null ? "Present" : formatYearMonth(end)}`;
}
