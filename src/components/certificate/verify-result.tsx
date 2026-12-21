"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CircleAlert, CircleCheck, CircleX } from "lucide-react";
import { Notice } from "@/components/ui/notice";
import { Spinner } from "@/components/ui/spinner";
import { useT } from "@/i18n/use-t";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { verifyCertificate } from "@/services/certificate.service";
import type { VerifyResult as Result } from "@/types/certificate";

function VerifyInner({ reference }: { reference: string }) {
  const { t, tMessage, locale } = useT();
  const code = useSearchParams().get("c") ?? "";

  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    // Walang code sa link = hindi mapapatunayan
    const lookup: Promise<Result> = code
      ? verifyCertificate(reference, code)
      : Promise.resolve<Result>({ status: "not_found" });

    lookup
      .then((data) => {
        if (active) setResult(data);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : "verify.error");
      });

    return () => {
      active = false;
    };
  }, [reference, code]);

  if (error) {
    return <Notice variant="error">{tMessage(error)}</Notice>;
  }

  if (!result) {
    return (
      <div role="status" className="flex items-center gap-2 text-muted-foreground">
        <Spinner />
        {t("verify.loading")}
      </div>
    );
  }

  const isValid = result.status === "valid";
  const isRevoked = result.status === "revoked";

  const tone = isValid
    ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950"
    : isRevoked
      ? "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950"
      : "border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950";

  const Icon = isValid ? CircleCheck : isRevoked ? CircleX : CircleAlert;
  const iconTone = isValid
    ? "text-green-700 dark:text-green-400"
    : isRevoked
      ? "text-red-700 dark:text-red-400"
      : "text-amber-700 dark:text-amber-400";

  return (
    <div className="space-y-6">
      <section
        role="status"
        className={cn("space-y-3 rounded-xl border p-6", tone)}
      >
        <div className="flex items-center gap-3">
          <Icon aria-hidden="true" className={cn("size-10 shrink-0", iconTone)} />
          <h2 className="text-2xl font-bold">
            {isValid
              ? t("verify.valid")
              : isRevoked
                ? t("verify.revoked")
                : t("verify.notFound")}
          </h2>
        </div>
        <p>
          {isValid
            ? t("verify.valid.note")
            : isRevoked
              ? t("verify.revoked.note")
              : t("verify.notFound.note")}
        </p>
      </section>

      {result.status !== "not_found" && (
        <dl className="divide-y rounded-lg border bg-card">
          {[
            { label: t("verify.row.document"), value: result.documentName },
            { label: t("verify.row.holder"), value: result.holder },
            {
              label: t("verify.row.date"),
              value: result.issuedAt ? formatDate(result.issuedAt, locale) : "-",
            },
            {
              label: t("verify.row.issuer"),
              value: t("cert.barangay", { name: result.barangay }) +
                `, ${result.municipality}, ${result.province}`,
            },
            { label: t("verify.row.reference"), value: result.referenceNo },
            ...(isRevoked && result.revokedAt
              ? [
                  {
                    label: t("verify.revoked"),
                    value: t("verify.revokedOn", {
                      date: formatDate(result.revokedAt, locale),
                    }),
                  },
                ]
              : []),
          ].map((row) => (
            <div
              key={row.label}
              className="grid gap-1 p-4 sm:grid-cols-3 sm:gap-2"
            >
              <dt className="text-sm text-muted-foreground">{row.label}</dt>
              <dd className="break-words text-base font-medium sm:col-span-2">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

// Ang useSearchParams ay nangangailangan ng Suspense boundary
export function VerifyResult({ reference }: { reference: string }) {
  const { t } = useT();

  return (
    <Suspense
      fallback={
        <div role="status" className="flex items-center gap-2 text-muted-foreground">
          <Spinner />
          {t("verify.loading")}
        </div>
      }
    >
      <VerifyInner reference={reference} />
    </Suspense>
  );
}
