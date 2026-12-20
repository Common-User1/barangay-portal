"use client";

import { useState } from "react";
import { Check, CircleAlert, ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Notice } from "@/components/ui/notice";
import { RequiredMark } from "@/components/ui/required-mark";
import { Textarea } from "@/components/ui/textarea";
import { requirementLabel } from "@/constants/requirements";
import { useT } from "@/i18n/use-t";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import { getDocumentUrl } from "@/services/admin-requests.service";
import type { RequestDocument, ReviewStatus } from "@/types/admin";
import type { DocumentRequirement } from "@/types/uploads";

type Decision = "accepted" | "rejected";

type RequestDocumentsProps = {
  documents: RequestDocument[];
  requirements: DocumentRequirement[];
  canReview: boolean;
  onReview: (id: string, decision: Decision, note: string) => Promise<boolean>;
};

const STATUS_STYLES: Record<ReviewStatus, string> = {
  pending: "border bg-muted text-muted-foreground",
  accepted:
    "border-green-200 bg-green-100 text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200",
  rejected:
    "border-red-200 bg-red-100 text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200",
};

function formatSize(bytes: number) {
  return bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function DocumentRow({
  doc,
  canReview,
  onReview,
}: {
  doc: RequestDocument;
  canReview: boolean;
  onReview: RequestDocumentsProps["onReview"];
}) {
  const { t, tMessage, locale } = useT();
  const [rejecting, setRejecting] = useState(false);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function openFile() {
    setError("");
    // Binubuksan agad ang tab (galing sa pindot ng user) para hindi harangin ng browser,
    // at saka itinatakda ang link kapag handa na.
    const win = window.open("", "_blank");
    if (win) win.opener = null;

    try {
      const url = await getDocumentUrl(doc.filePath);
      if (!win) {
        setError("docs.openError");
        return;
      }
      win.location.href = url;
    } catch (err) {
      win?.close();
      setError(err instanceof Error ? err.message : "docs.openError");
    }
  }

  async function decide(decision: Decision) {
    if (decision === "rejected" && !note.trim()) {
      setError("docs.note.required");
      return;
    }

    setBusy(true);
    setError("");
    const ok = await onReview(doc.id, decision, decision === "rejected" ? note : "");
    setBusy(false);

    if (ok) {
      setRejecting(false);
      setNote("");
    } else {
      setError("error.documentReview");
    }
  }

  const decisionLabel =
    doc.reviewStatus === "accepted"
      ? t("docs.status.accepted")
      : t("docs.status.rejected");

  return (
    <li className="space-y-3 rounded-md border p-3">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-0.5">
          <p className="truncate text-sm font-medium">{doc.fileName}</p>
          <p className="text-sm text-muted-foreground">
            {formatSize(doc.sizeBytes)} ·{" "}
            {t("docs.uploadedOn", { date: formatDateTime(doc.createdAt, locale) })}
          </p>
        </div>
        <span
          className={cn(
            "inline-flex items-center rounded-full px-3 py-1 text-sm font-medium",
            STATUS_STYLES[doc.reviewStatus]
          )}
        >
          {t(`docs.status.${doc.reviewStatus}` as "docs.status.pending")}
        </span>
      </div>

      {doc.reviewStatus !== "pending" && doc.reviewedAt && (
        <p className="text-sm text-muted-foreground">
          {t("docs.reviewedBy", {
            decision: decisionLabel,
            name: doc.reviewedByName ?? "-",
            date: formatDateTime(doc.reviewedAt, locale),
          })}
        </p>
      )}
      {doc.reviewNote && (
        <p className="rounded-md bg-muted p-3 text-sm text-foreground">
          {doc.reviewNote}
        </p>
      )}

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Button type="button" variant="outline" onClick={openFile}>
          <ExternalLink aria-hidden="true" className="size-4" />
          {t("docs.open")}
        </Button>

        {canReview && doc.reviewStatus !== "accepted" && (
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => decide("accepted")}
          >
            <Check aria-hidden="true" className="size-4" />
            {t("docs.accept")}
          </Button>
        )}

        {canReview && doc.reviewStatus !== "rejected" && !rejecting && (
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => setRejecting(true)}
          >
            <X aria-hidden="true" className="size-4" />
            {t("docs.reject")}
          </Button>
        )}
      </div>

      {rejecting && (
        <div className="space-y-2 rounded-md border bg-surface p-3">
          <Label htmlFor={`note-${doc.id}`}>{t("docs.note.label")}</Label>
          <Textarea
            id={`note-${doc.id}`}
            className="text-base"
            rows={2}
            placeholder={t("docs.note.placeholder")}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              type="button"
              variant="destructive"
              disabled={busy}
              onClick={() => decide("rejected")}
            >
              {t("docs.save")}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={() => {
                setRejecting(false);
                setNote("");
                setError("");
              }}
            >
              {t("common.cancel")}
            </Button>
          </div>
        </div>
      )}

      {error && <Notice variant="error">{tMessage(error)}</Notice>}
    </li>
  );
}

// Mga file ng request, naka-grupo ayon sa requirement, para suriin ng staff
export function RequestDocuments({
  documents,
  requirements,
  canReview,
  onReview,
}: RequestDocumentsProps) {
  const { t } = useT();

  return (
    <section
      aria-labelledby="documents-heading"
      className="space-y-4 rounded-lg border bg-card p-5 shadow-sm"
    >
      <h2 id="documents-heading" className="text-lg font-semibold">
        {t("docs.title")}
      </h2>

      {!canReview && (
        <p className="text-sm text-muted-foreground">{t("docs.readOnly")}</p>
      )}

      {requirements.map((requirement) => {
        const files = documents.filter(
          (doc) => doc.requirementKey === requirement.key
        );

        return (
          <div key={requirement.key} className="space-y-2">
            <h3 className="font-medium">
              {requirementLabel(requirement.key, t)}
              {requirement.isRequired && <RequiredMark />}
            </h3>

            {files.length === 0 ? (
              <p
                className={cn(
                  "flex items-center gap-1.5 text-sm",
                  requirement.isRequired
                    ? "text-destructive"
                    : "text-muted-foreground"
                )}
              >
                {requirement.isRequired && (
                  <CircleAlert aria-hidden="true" className="size-4" />
                )}
                {t("docs.none")}
              </p>
            ) : (
              <ul className="space-y-3">
                {files.map((doc) => (
                  <DocumentRow
                    key={doc.id}
                    doc={doc}
                    canReview={canReview}
                    onReview={onReview}
                  />
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </section>
  );
}
