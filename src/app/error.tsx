"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { PageContainer } from "@/components/layout/page-container";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <PageContainer>
      <Notice variant="error" title="May nangyaring problema">
        Hindi namin ma-load ang pahinang ito ngayon. Subukan ulit, o bumalik sa
        unang pahina.
      </Notice>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="button" onClick={reset}>
          Subukan ulit
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Bumalik sa unang pahina</Link>
        </Button>
      </div>
    </PageContainer>
  );
}
