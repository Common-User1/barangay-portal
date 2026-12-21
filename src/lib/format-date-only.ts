// Para sa petsang walang oras (halimbawa pickup_date: "2026-12-22"). Hindi ito lilipat ng araw dahil sa time zone.
export function formatDateOnly(ymd: string, locale: string) {
  return new Date(`${ymd}T00:00:00Z`).toLocaleDateString(locale, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Petsa ngayon sa oras ng Pilipinas, YYYY-MM-DD
export function todayInManila() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Manila" });
}
