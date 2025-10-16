export function toISODateTime(date: string, time: string) {
  // date: YYYY-MM-DD, time: HH:mm
  return new Date(`${date}T${time}:00`).toISOString();
}

export function formatShortDateRange(startISO: string, endISO: string) {
  const s = new Date(startISO);
  const e = new Date(endISO);
  const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
  return `${s.toLocaleDateString(undefined, opts)} — ${e.toLocaleDateString(undefined, opts)}`;
}
