// Iniuugnay ang field sa error at gabay nito para mabasa ng screen reader
export function fieldAria(id: string, hasError: boolean, hasHint = false) {
  const describedBy = [hasHint ? `${id}-hint` : "", hasError ? `${id}-error` : ""]
    .filter(Boolean)
    .join(" ");

  return {
    "aria-invalid": hasError ? (true as const) : undefined,
    "aria-describedby": describedBy || undefined,
  };
}
