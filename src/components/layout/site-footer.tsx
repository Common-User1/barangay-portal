"use client";

import { useT } from "@/i18n/use-t";

export function SiteFooter() {
  const { t } = useT();

  return (
    <footer className="border-t bg-card px-4 py-6 text-center text-sm text-muted-foreground sm:px-6">
      {t("footer.text")}
    </footer>
  );
}
