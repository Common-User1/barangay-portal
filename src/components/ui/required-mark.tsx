"use client";

import { useT } from "@/i18n/use-t";

export function RequiredMark() {
  const { t } = useT();

  return (
    <>
      <span aria-hidden="true" className="ml-0.5 text-destructive">
        *
      </span>
      <span className="sr-only"> {t("common.required")}</span>
    </>
  );
}
