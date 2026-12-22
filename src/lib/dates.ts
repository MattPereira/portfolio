const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export interface DateRange {
  start: string;
  end: string | null;
}

export function formatYearMonth(yearMonth: string): string {
  const [year, month] = yearMonth.split("-");
  return `${months[Number(month) - 1]} ${year}`;
}

function formatRange({ start, end }: DateRange, separator: string): string {
  if (start === end) return formatYearMonth(start);
  return `${formatYearMonth(start)}${separator}${end === null ? "Present" : formatYearMonth(end)}`;
}

export function formatDates(range: DateRange): string {
  return formatRange(range, " – ");
}

export function formatResumeDates(range: DateRange): string {
  return formatRange(range, " - ");
}
