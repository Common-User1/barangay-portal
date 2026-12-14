// Working days ayon sa oras sa Pilipinas. Dapat tugma ito sa add_working_days sa database
// (hindi binibilang ang Sabado at Linggo; wala pang talaan ng holiday).
const TIMEZONE = "Asia/Manila";

// YYYY-MM-DD sa oras ng Pilipinas
function manilaDate(date: Date) {
  return date.toLocaleDateString("en-CA", { timeZone: TIMEZONE });
}

function atNoon(ymd: string) {
  return new Date(`${ymd}T12:00:00Z`);
}

function isWeekday(ymd: string) {
  const day = atNoon(ymd).getUTCDay();
  return day !== 0 && day !== 6;
}

function nextDay(ymd: string) {
  const date = atNoon(ymd);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

// Ilang working days mula ngayon hanggang sa takdang petsa. Negatibo kung lampas na.
export function workingDaysUntil(dueIso: string, now: Date = new Date()) {
  const today = manilaDate(now);
  const due = manilaDate(new Date(dueIso));

  if (due === today) return 0;

  const forward = due > today;
  let current = forward ? today : due;
  const end = forward ? due : today;
  let count = 0;

  while (current < end) {
    current = nextDay(current);
    if (isWeekday(current)) count += 1;
  }

  return forward ? count : -count;
}

export function formatDueDate(dueIso: string, locale: string) {
  return new Date(dueIso).toLocaleDateString(locale, {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: TIMEZONE,
  });
}
