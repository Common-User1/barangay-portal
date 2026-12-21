"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Label } from "@/components/ui/label";
import { RequiredMark } from "@/components/ui/required-mark";
import { Textarea } from "@/components/ui/textarea";
import { useT } from "@/i18n/use-t";
import { formatDateTime } from "@/lib/format";
import {
  issueCertificate,
  revokeCertificate,
} from "@/services/admin-requests.service";
import type { CertificateInfo } from "@/types/admin";

type CertificatePanelProps = {
  requestId: string;
  certificate: CertificateInfo;
  onChanged: () => void;
};

// Sertipiko ng request: i-isyu, buksan para i-print, o bawiin
export function CertificatePanel({
  requestId,
  certificate,
  onChanged,
}: CertificatePanelProps) {
  const { t, locale } = useT();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [revoking, setRevoking] = useState(false);
  const [reason, setReason] = useState("");

  const issued = !!certificate.code;
  const revoked = !!certificate.revokedAt;

  async function handleIssue() {
    setBusy(true);
    setError("");
    try {
      await issueCertificate(requestId);
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "error.generic");
    } finally {
      setBusy(false);
    }
  }

  async function handleRevoke() {
    if (!reason.trim()) {
      setError("certpanel.reasonRequired");
      return;
    }

    setBusy(true);
    setError("");
    try {
      await revokeCertificate(requestId, reason);
      setRevoking(false);
      setReason("");
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "error.generic");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      aria-labelledby="certificate-heading"
      className="space-y-4 rounded-lg border bg-card p-5 shadow-sm"
    >
      <h2 id="certificate-heading" className="text-lg font-semibold">
        {t("certpanel.title")}
      </h2>

      {!issued && (
        <>
          <p className="text-sm text-muted-foreground">{t("certpanel.none")}</p>
          <FieldError message={error} />
          <Button type="button" disabled={busy} onClick={handleIssue}>
            {busy ? t("certpanel.issuing") : t("certpanel.issue")}
          </Button>
        </>
      )}

      {issued && (
        <div className="space-y-3">
          {certificate.issuedAt && (
            <p className="rounded-md bg-muted p-3 text-sm">
              {t("certpanel.issuedBy", {
                date: formatDateTime(certificate.issuedAt, locale),
                name: certificate.issuedByName ?? "-",
              })}
            </p>
          )}

          {revoked && certificate.revokedAt && (
            <p
              role="status"
              className="rounded-md border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100"
            >
              {t("certpanel.revoked", {
                date: formatDateTime(certificate.revokedAt, locale),
                name: certificate.revokedByName ?? "-",
                reason: certificate.revokedReason ?? "-",
              })}
            </p>
          )}

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <Button asChild variant="outline">
              <Link
                href={`/certificate/${requestId}`}
                target="_blank"
                rel="noopener"
              >
                {t("certpanel.open")}
              </Link>
            </Button>

            {!revoked && !revoking && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setRevoking(true)}
              >
                {t("certpanel.revoke")}
              </Button>
            )}
          </div>

          {revoking && !revoked && (
            <div className="space-y-2 rounded-md border bg-surface p-3">
              <Label htmlFor="revoke-reason">
                {t("certpanel.revokeReason")}
                <RequiredMark />
              </Label>
              <Textarea
                id="revoke-reason"
                className="text-base"
                rows={2}
                maxLength={300}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
              <FieldError message={error} />
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  type="button"
                  variant="destructive"
                  disabled={busy}
                  onClick={handleRevoke}
                >
                  {t("certpanel.revokeConfirm")}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={busy}
                  onClick={() => {
                    setRevoking(false);
                    setReason("");
                    setError("");
                  }}
                >
                  {t("common.cancel")}
                </Button>
              </div>
            </div>
          )}

          {!revoking && <FieldError message={error} />}
        </div>
      )}
    </section>
  );
}
