"use client";

import Link from "next/link";
import { useT } from "@/i18n/use-t";

export function SiteFooter() {
  const { t } = useT();

  return (
    <footer className="border-t bg-card px-4 py-6 text-center text-sm text-muted-foreground sm:px-6">
      <p>{t("footer.text")}</p>
      <p className="mt-2">
        <Link
          href="/privacy"
          className="text-primary underline underline-offset-2 hover:no-underline"
        >
          {t("footer.privacy")}
        </Link>
      </p>
    </footer>
  );
}
