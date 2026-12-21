"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, Printer } from "lucide-react";
import { AuthGuard } from "@/components/layout/auth-guard";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { CertificateSheet } from "@/components/certificate/certificate-sheet";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { Spinner } from "@/components/ui/spinner";
import { useT } from "@/i18n/use-t";
import { getCertificateData } from "@/services/certificate.service";
import type { CertificateData } from "@/types/certificate";

function CertificateLoader({ requestId }: { requestId: string }) {
  const { t, tMessage } = useT();
  const [data, setData] = useState<CertificateData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getCertificateData(requestId)
      .then((result) => {
        if (active) setData(result);
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : "certview.error");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [requestId]);

  const backHref = `/admin/requests/${requestId}`;

  return (
    <div className="space-y-6 p-4 print:p-0">
      {/* Toolbar: hindi kasama sa pag-print */}
      <div className="mx-auto flex max-w-[210mm] flex-wrap items-center justify-between gap-3 print:hidden">
        <Button asChild variant="outline">
          <Link href={backHref}>
            <ChevronLeft aria-hidden="true" className="size-4" />
            {t("certview.back")}
          </Link>
        </Button>
        <div className="flex items-center gap-3">
          <LanguageToggle />
          {data?.code && (
            <Button type="button" onClick={() => window.print()}>
              <Printer aria-hidden="true" className="size-4" />
              {t("certview.print")}
            </Button>
          )}
        </div>
      </div>

      {loading && (
        <div
          role="status"
          className="mx-auto flex max-w-[210mm] items-center gap-2 text-muted-foreground print:hidden"
        >
          <Spinner />
          {t("certview.loading")}
        </div>
      )}

      {error && (
        <div className="mx-auto max-w-[210mm] print:hidden">
          <Notice variant="error">{tMessage(error)}</Notice>
        </div>
      )}

      {!loading && !error && !data && (
        <div className="mx-auto max-w-[210mm] print:hidden">
          <Notice variant="error">{t("review.notFound.title")}</Notice>
        </div>
      )}

      {data && !data.code && (
        <div className="mx-auto max-w-[210mm] space-y-1 print:hidden">
          <Notice variant="info" title={t("certview.notIssued.title")}>
            {t("certview.notIssued.body")}
          </Notice>
        </div>
      )}

      {data?.code && (
        <>
          {data.revokedAt && (
            <div className="mx-auto max-w-[210mm] print:hidden">
              <Notice variant="error">{t("certview.revokedNotice")}</Notice>
            </div>
          )}
          {/* Ang sheet ay may sariling lapad (210mm); sa maliit na screen, pwedeng i-scroll pahalang */}
          <div className="overflow-x-auto print:overflow-visible">
            <CertificateSheet
              data={data}
              verifyUrl={`${window.location.origin}/verify/${encodeURIComponent(
                data.referenceNo
              )}?c=${data.code}`}
            />
          </div>
        </>
      )}
    </div>
  );
}

export function CertificateView({ requestId }: { requestId: string }) {
  return (
    <AuthGuard allowedRoles={["staff", "admin"]}>
      <CertificateLoader requestId={requestId} />
    </AuthGuard>
  );
}
