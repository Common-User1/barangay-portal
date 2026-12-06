"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { useT } from "@/i18n/use-t";

export function NotFoundContent() {
  const { t } = useT();

  return (
    <EmptyState
      icon={Search}
      title={t("notFound.title")}
      description={t("notFound.body")}
      action={
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/">{t("common.backHome")}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/requests/new">{t("common.requestDocument")}</Link>
          </Button>
        </div>
      }
    />
  );
}
