// Ang locale ay galing sa napiling wika ("en-PH" o "fil-PH")
export function formatDate(iso: string, locale = "en-PH") {
  return new Date(iso).toLocaleDateString(locale, { dateStyle: "medium" });
}

export function formatDateTime(iso: string, locale = "en-PH") {
  return new Date(iso).toLocaleString(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

// Ang "freeLabel" ay ang salin ng "Free" sa napiling wika
export function formatFee(fee: number, freeLabel = "Free") {
  return fee === 0 ? freeLabel : `₱${fee}`;
}
