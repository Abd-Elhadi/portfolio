const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "2026-10" -> "Oct 2026". Returns "" for empty or malformed input. */
export function formatMonth(value: string, style: "short" | "long" = "short"): string {
  const match = /^(\d{4})-(\d{2})/.exec(value);
  if (!match) return "";
  const [, year, month] = match;
  const names = style === "long" ? LONG_MONTHS : MONTHS;
  const name = names[Number(month) - 1];
  return name ? `${name} ${year}` : "";
}

/** Range label; `null` end means present. */
export function formatRange(start: string, end: string | null): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "Present"}`;
}

/** Machine-readable value for <time dateTime>. */
export function isoMonth(value: string): string {
  return /^\d{4}-\d{2}/.test(value) ? value.slice(0, 7) : "";
}
