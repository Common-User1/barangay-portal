export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fil-PH", { dateStyle: "medium" });
}

export function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("fil-PH", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function formatFee(fee: number) {
  return fee === 0 ? "Libre" : `₱${fee}`;
}
