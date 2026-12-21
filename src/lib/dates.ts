const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatYearMonth(yearMonth: string): string {
  const [year, month] = yearMonth.split("-");
  return `${months[Number(month) - 1]} ${year}`;
}

export function formatDates({ start, end }: { start: string; end: string | null }): string {
  if (start === end) return formatYearMonth(start);
  return `${formatYearMonth(start)} – ${end === null ? "Present" : formatYearMonth(end)}`;
}
