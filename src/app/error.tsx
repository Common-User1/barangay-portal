"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { PageContainer } from "@/components/layout/page-container";
import { useT } from "@/i18n/use-t";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const { t } = useT();

  return (
    <PageContainer>
      <Notice variant="error" title={t("errorPage.title")}>
        {t("errorPage.body")}
      </Notice>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="button" onClick={reset}>
          {t("common.retry")}
        </Button>
        <Button asChild variant="outline">
          <Link href="/">{t("common.backHome")}</Link>
        </Button>
      </div>
    </PageContainer>
  );
}
