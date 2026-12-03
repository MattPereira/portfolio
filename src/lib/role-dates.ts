import type { Role } from "@/content/types";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatYearMonth(yearMonth: string): string {
  const [year, month] = yearMonth.split("-");
  return `${months[Number(month) - 1]} ${year}`;
}

/** A Role's dates as shown in its tag, e.g. `Jun 2024 – Apr 2026` or `Aug 2026 – Present`. */
export function formatRoleDates({ start, end }: Pick<Role, "start" | "end">): string {
  return `${formatYearMonth(start)} – ${end === null ? "Present" : formatYearMonth(end)}`;
}
