"use client";

import { useT } from "@/i18n/use-t";

export function PageLoading() {
  const { t } = useT();

  return (
    <p role="status" className="text-muted-foreground">
      {t("common.loading")}
    </p>
  );
}
