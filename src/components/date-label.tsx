import { type DateRange, formatDates, formatYearMonth } from "@/lib/dates";

export function DateLabel({ dates }: { dates: DateRange }) {
  if (dates.end !== null) return formatDates(dates);
  return (
    <>
      {formatYearMonth(dates.start)} – <span className="text-foreground">Present</span>
    </>
  );
}
