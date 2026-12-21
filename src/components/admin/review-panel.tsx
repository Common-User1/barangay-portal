"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Label } from "@/components/ui/label";
import { Notice } from "@/components/ui/notice";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { StatusBadge } from "@/components/requests/status-badge";
import { StatusTimeline } from "@/components/requests/status-timeline";
import { STATUS_LABEL_KEYS } from "@/constants/status";
import {
  STATUS_ACTIONS,
  type StatusAction,
} from "@/constants/status-actions";
import { useT } from "@/i18n/use-t";
import { formatDateTime, formatFee } from "@/lib/format";
import {
  getRequestDetail,
  reviewDocument,
  updateRequestStatus,
} from "@/services/admin-requests.service";
import { ActivityLog } from "@/components/admin/activity-log";
import { CertificatePanel } from "@/components/admin/certificate-panel";
import { PaymentPanel } from "@/components/admin/payment-panel";
import { ReleasePanel } from "@/components/admin/release-panel";
import { RequestDocuments } from "@/components/admin/request-documents";
import { requirementLabel } from "@/constants/requirements";
import { DueBadge } from "@/components/admin/due-badge";
import type { AdminRequestDetail } from "@/types/admin";

type ReviewPanelProps = {
  requestId: string;
};

function BackLink() {
  const { t } = useT();

  return (
    <Link
      href="/admin/requests"
      className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
    >
      <ChevronLeft aria-hidden="true" className="size-4" />
      {t("review.back")}
    </Link>
  );
}

function ReviewSkeleton() {
  const { t } = useT();

  return (
    <div role="status" className="space-y-6">
      <span className="sr-only">{t("review.loading")}</span>
      <Skeleton className="h-4 w-36" />
      <div className="flex items-start justify-between gap-3">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-7 w-24 rounded-full" />
      </div>
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <div className="overflow-hidden rounded-lg border bg-card">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="flex gap-4 border-b px-5 py-4 last:border-b-0"
              >
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 flex-1" />
              </div>
            ))}
          </div>
          <Skeleton className="h-40 w-full" />
        </div>
        <Skeleton className="h-80 w-full lg:col-span-2" />
      </div>
    </div>
  );
}

export function ReviewPanel({ requestId }: ReviewPanelProps) {
  const { t, tMessage, locale } = useT();
  const [detail, setDetail] = useState<AdminRequestDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");
  const [success, setSuccess] = useState("");
  const [docError, setDocError] = useState("");
  // null = awtomatikong pagpili (mga kulang o hindi tinanggap)
  const [selectedKeys, setSelectedKeys] = useState<string[] | null>(null);

  // Kukunin ang data tuwing magbabago ang requestId o reloadKey
  useEffect(() => {
    let active = true;

    getRequestDetail(requestId)
      .then((data) => {
        if (!active) return;
        setDetail(data);
        setLoadError("");
      })
      .catch((err) => {
        if (!active) return;
        setLoadError(err instanceof Error ? err.message : "error.generic");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [requestId, reloadKey]);

  // Desisyon sa isang file; ibinabalik kung nagtagumpay
  async function handleReviewDocument(
    id: string,
    decision: "accepted" | "rejected",
    note: string
  ) {
    setDocError("");
    try {
      await reviewDocument(id, decision, note);
      setReloadKey((key) => key + 1);
      return true;
    } catch (err) {
      setDocError(err instanceof Error ? err.message : "error.generic");
      return false;
    }
  }

  async function handleAction(action: StatusAction, keys: string[]) {
    if (action.requiresComment && !comment.trim()) {
      setActionError("review.comment.required");
      return;
    }

    if (action.to === "needs_info" && keys.length === 0) {
      setActionError("review.needsInfo.selectItems");
      return;
    }

    setSaving(true);
    setActionError("");
    setSuccess("");

    try {
      await updateRequestStatus(requestId, action.to, comment, keys);
      setComment("");
      setSelectedKeys(null);
      setSuccess(
        t("review.updated", { status: t(STATUS_LABEL_KEYS[action.to]) })
      );
      setReloadKey((key) => key + 1); // i-refresh ang detalye at timeline
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "error.generic");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <ReviewSkeleton />;
  }

  if (loadError) {
    return (
      <div className="space-y-3">
        <Notice variant="error">{tMessage(loadError)}</Notice>
        <Button asChild variant="outline">
          <Link href="/admin/requests">{t("review.back")}</Link>
        </Button>
      </div>
    );
  }

  if (!detail) {
    return (
      <EmptyState
        icon={Search}
        title={t("review.notFound.title")}
        description={t("review.notFound.body")}
        action={
          <Button asChild variant="outline">
            <Link href="/admin/requests">{t("review.back")}</Link>
          </Button>
        }
      />
    );
  }

  const actions = STATUS_ACTIONS[detail.status];
  const canReviewDocs = ["submitted", "under_review", "needs_info"].includes(
    detail.status
  );
  const canAskInfo = actions.some((action) => action.to === "needs_info");

  // Awtomatikong mga hihilingin: walang tinanggap na file, at walang file o may hindi tinanggap
  const autoKeys = detail.uploadRequirements
    .filter((req) => {
      const files = detail.documents.filter((d) => d.requirementKey === req.key);
      const hasAccepted = files.some((d) => d.reviewStatus === "accepted");
      return (
        !hasAccepted &&
        (files.length === 0 || files.some((d) => d.reviewStatus === "rejected"))
      );
    })
    .map((req) => req.key);
  const effectiveKeys = selectedKeys ?? autoKeys;

  function toggleKey(key: string) {
    const base = selectedKeys ?? autoKeys;
    setSelectedKeys(
      base.includes(key) ? base.filter((k) => k !== key) : [...base, key]
    );
  }

  const rows = [
    { label: t("review.row.reference"), value: detail.referenceNo },
    { label: t("review.row.name"), value: detail.fullName },
    { label: t("review.row.address"), value: detail.address },
    {
      label: t("review.row.mobile"),
      value: detail.contactNumber,
      isPhone: true,
    },
    { label: t("review.row.purpose"), value: detail.purpose },
    {
      label: t("review.row.fee"),
      value: formatFee(detail.fee, t("common.free")),
    },
    {
      label: t("review.row.requirements"),
      value: detail.requirements.join(", "),
    },
    {
      label: t("review.row.submitted"),
      value: formatDateTime(detail.createdAt, locale),
    },
  ];

  return (
    <div className="space-y-6">
      <BackLink />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold">{detail.documentName}</h1>
          <p className="text-sm text-muted-foreground">
            {t("common.referenceLine", { ref: detail.referenceNo })}
          </p>
        </div>
        <StatusBadge status={detail.status} />
      </div>

      <DueBadge
        status={detail.status}
        dueAt={detail.dueAt}
        slaStartedAt={detail.slaStartedAt}
        slaPausedAt={detail.slaPausedAt}
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <section className="space-y-6 lg:col-span-3">
          <div className="overflow-hidden rounded-lg border bg-card shadow-sm">
            <h2 className="border-b bg-surface px-5 py-3 text-lg font-semibold">
              {t("review.details")}
            </h2>
            <dl className="divide-y">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-1 px-5 py-4 sm:grid-cols-3 sm:gap-2"
                >
                  <dt className="text-sm text-muted-foreground">
                    {row.label}
                  </dt>
                  <dd className="break-words text-base font-medium sm:col-span-2">
                    {row.isPhone ? (
                      <a
                        href={`tel:${row.value}`}
                        className="text-primary hover:underline"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {detail.uploadRequirements.length > 0 && (
            <>
              {docError && <Notice variant="error">{tMessage(docError)}</Notice>}
              <RequestDocuments
                documents={detail.documents}
                requirements={detail.uploadRequirements}
                canReview={canReviewDocs}
                onReview={handleReviewDocument}
              />
            </>
          )}

          <PaymentPanel
            key={`payment-${reloadKey}`}
            requestId={requestId}
            status={detail.status}
            fee={detail.fee}
            payment={detail.payment}
            pickup={detail.pickup}
            release={detail.release}
            onChanged={() => setReloadKey((key) => key + 1)}
          />

          {["approved", "ready_for_pickup", "released"].includes(detail.status) && (
            <CertificatePanel
              key={`certificate-${reloadKey}`}
              requestId={requestId}
              certificate={detail.certificate}
              onChanged={() => setReloadKey((key) => key + 1)}
            />
          )}

          {detail.status === "ready_for_pickup" && (
            <ReleasePanel
              key={`release-${reloadKey}`}
              requestId={requestId}
              residentName={detail.fullName}
              onChanged={() => setReloadKey((key) => key + 1)}
            />
          )}

          <div className="space-y-4 rounded-lg border bg-card p-5 shadow-sm">
            <h2 className="text-lg font-semibold">
              {t("review.update.title")}
            </h2>

            {actions.length === 0 ? (
              <p className="text-muted-foreground">
                {detail.status === "ready_for_pickup"
                  ? t("review.readyHint")
                  : t("review.done")}
              </p>
            ) : (
              <>
                {canAskInfo && (
                  <fieldset className="space-y-2 rounded-md border p-3">
                    <legend className="px-1 text-sm font-medium">
                      {t("review.needsInfo.title")}
                    </legend>
                    <p className="text-sm text-muted-foreground">
                      {t("review.needsInfo.hint")}
                    </p>
                    {detail.uploadRequirements.map((req) => (
                      <label
                        key={req.key}
                        className="flex min-h-11 cursor-pointer items-center gap-3"
                      >
                        <input
                          type="checkbox"
                          className="size-5 accent-primary"
                          checked={effectiveKeys.includes(req.key)}
                          onChange={() => toggleKey(req.key)}
                        />
                        {requirementLabel(req.key, t)}
                      </label>
                    ))}
                  </fieldset>
                )}

                <div className="space-y-2">
                  <Label htmlFor="comment">{t("review.comment.label")}</Label>
                  <Textarea
                    id="comment"
                    className="text-base"
                    rows={3}
                    placeholder={t("review.comment.placeholder")}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                </div>

                {actionError && (
                  <Notice variant="error">{tMessage(actionError)}</Notice>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  {actions.map((action) => (
                    <Button
                      key={action.to}
                      type="button"
                      size="lg"
                      variant={action.variant}
                      className="w-full sm:w-auto"
                      disabled={saving}
                      onClick={() => handleAction(action, effectiveKeys)}
                    >
                      {saving ? t("review.saving") : t(action.labelKey)}
                    </Button>
                  ))}
                </div>
              </>
            )}

            {success && <Notice variant="success">{success}</Notice>}
          </div>

          <ActivityLog entries={detail.history} events={detail.events} />
        </section>

        <section className="space-y-4 self-start rounded-lg border bg-card p-5 shadow-sm lg:sticky lg:top-24 lg:col-span-2">
          <h2 className="text-lg font-semibold">{t("review.timeline")}</h2>
          <StatusTimeline status={detail.status} history={detail.history} />
        </section>
      </div>
    </div>
  );
}
