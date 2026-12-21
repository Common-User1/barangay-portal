"use client";

import { QrCode } from "@/components/certificate/qr-code";
import type { MessageKey } from "@/i18n/messages";
import { useT } from "@/i18n/use-t";
import type { CertificateData } from "@/types/certificate";

const BODY_KEYS: Record<string, MessageKey> = {
  clearance: "cert.body.clearance",
  residency: "cert.body.residency",
  indigency: "cert.body.indigency",
  business: "cert.body.business",
};

type CertificateSheetProps = {
  data: CertificateData;
  verifyUrl: string;
};

// Ang sertipiko: pahinang A4 na handa nang i-print. Laging puti at itim ang kulay (papel ito),
// kahit naka-dark mode ang screen.
export function CertificateSheet({ data, verifyUrl }: CertificateSheetProps) {
  const { t, locale } = useT();
  const { barangay } = data;

  const bodyKey = BODY_KEYS[data.documentTypeId] ?? "cert.body.residency";
  const issuedDate = data.issuedAt
    ? new Date(data.issuedAt).toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "Asia/Manila",
      })
    : "";

  const place = {
    barangay: barangay.name,
    municipality: barangay.municipality,
    province: barangay.province,
  };

  return (
    <>
      <style>{"@page { size: A4; margin: 0; }"}</style>

      <article
        className="relative mx-auto bg-white text-slate-900 shadow-lg print:shadow-none"
        style={{ width: "210mm", minHeight: "297mm", padding: "18mm" }}
      >
        <header className="space-y-1 border-b-2 border-slate-800 pb-5 text-center">
          <p className="text-sm">{t("cert.republic")}</p>
          <p className="text-sm">{barangay.province}</p>
          <p className="text-sm">{barangay.municipality}</p>
          <p className="text-xl font-bold uppercase tracking-wide">
            {t("cert.barangay", { name: barangay.name })}
          </p>
          <p className="text-sm font-semibold">{t("cert.office")}</p>
        </header>

        <h1 className="mt-10 text-center text-3xl font-bold uppercase tracking-widest">
          {data.documentName}
        </h1>

        <p className="mt-10 font-bold">{t("cert.toWhom")}</p>

        <p className="mt-5 text-justify text-[13pt] leading-8 indent-12">
          {t(bodyKey, {
            name: data.fullName.toUpperCase(),
            address: data.address,
            purpose: data.purpose,
            ...place,
          })}
        </p>

        <p className="mt-6 text-justify text-[13pt] leading-8 indent-12">
          {t("cert.issuedOn", { date: issuedDate, ...place })}
        </p>

        <div className="mt-24 flex justify-end">
          <div className="w-72 text-center">
            <p className="border-t border-slate-800 pt-1 font-bold uppercase">
              {barangay.captain}
            </p>
            <p className="text-sm">{t("cert.captain")}</p>
          </div>
        </div>

        <footer className="absolute inset-x-[18mm] bottom-[18mm] flex items-end gap-5 border-t pt-4">
          {data.code && (
            <QrCode
              value={verifyUrl}
              label={t("cert.reference", { ref: data.referenceNo })}
            />
          )}
          <div className="min-w-0 space-y-1 text-[9pt] leading-snug">
            <p className="font-semibold">
              {t("cert.reference", { ref: data.referenceNo })}
            </p>
            <p className="break-all">{t("cert.verify", { url: verifyUrl })}</p>
            <p className="italic">{t("cert.seal")}</p>
          </div>
        </footer>

        {data.revokedAt && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <span className="-rotate-30 rounded-lg border-8 border-red-600 px-10 py-4 text-7xl font-black tracking-widest text-red-600 opacity-60">
              {t("cert.revokedStamp")}
            </span>
          </div>
        )}
      </article>
    </>
  );
}
