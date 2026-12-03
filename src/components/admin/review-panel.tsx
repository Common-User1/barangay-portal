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
import { STATUS_CONFIG } from "@/constants/status";
import {
  STATUS_ACTIONS,
  type StatusAction,
} from "@/constants/status-actions";
import { formatDateTime, formatFee } from "@/lib/format";
import {
  getRequestDetail,
  updateRequestStatus,
} from "@/services/admin-requests.service";
import type { AdminRequestDetail } from "@/types/admin";

type ReviewPanelProps = {
  requestId: string;
};

function BackLink() {
  return (
    <Link
      href="/admin"
      className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
    >
      <ChevronLeft aria-hidden="true" className="size-4" />
      Bumalik sa listahan
    </Link>
  );
}

function ReviewSkeleton() {
  return (
    <div role="status" className="space-y-6">
      <span className="sr-only">Kinukuha ang request...</span>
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
  const [detail, setDetail] = useState<AdminRequestDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");
  const [success, setSuccess] = useState("");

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
        setLoadError(
          err instanceof Error ? err.message : "May nangyaring problema."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [requestId, reloadKey]);

  async function handleAction(action: StatusAction) {
    if (action.requiresComment && !comment.trim()) {
      setActionError(
        "Maglagay ng dahilan sa komento para maintindihan ng residente."
      );
      return;
    }

    setSaving(true);
    setActionError("");
    setSuccess("");

    try {
      await updateRequestStatus(requestId, action.to, comment);
      setComment("");
      setSuccess(`Na-update ang status: ${STATUS_CONFIG[action.to].label}.`);
      setReloadKey((key) => key + 1); // i-refresh ang detalye at timeline
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "May nangyaring problema."
      );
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
        <Notice variant="error">{loadError}</Notice>
        <Button asChild variant="outline">
          <Link href="/admin">Bumalik sa listahan</Link>
        </Button>
      </div>
    );
  }

  if (!detail) {
    return (
      <EmptyState
        icon={Search}
        title="Walang nahanap na request"
        description="Maaaring nabura na ito o mali ang link. Bumalik sa listahan para makita ang mga kasalukuyang request."
        action={
          <Button asChild variant="outline">
            <Link href="/admin">Bumalik sa listahan</Link>
          </Button>
        }
      />
    );
  }

  const actions = STATUS_ACTIONS[detail.status];

  const rows = [
    { label: "Reference number", value: detail.referenceNo },
    { label: "Pangalan", value: detail.fullName },
    { label: "Address", value: detail.address },
    { label: "Mobile number", value: detail.contactNumber, isPhone: true },
    { label: "Layunin", value: detail.purpose },
    { label: "Bayad", value: formatFee(detail.fee) },
    { label: "Kailangang dokumento", value: detail.requirements.join(", ") },
    { label: "Isinumite", value: formatDateTime(detail.createdAt) },
  ];

  return (
    <div className="space-y-6">
      <BackLink />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold">{detail.documentName}</h1>
          <p className="text-sm text-muted-foreground">
            Reference number: {detail.referenceNo}
          </p>
        </div>
        <StatusBadge status={detail.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <section className="space-y-6 lg:col-span-3">
          <div className="overflow-hidden rounded-lg border bg-card shadow-sm">
            <h2 className="border-b bg-surface px-5 py-3 text-lg font-semibold">
              Detalye ng request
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

          <div className="space-y-4 rounded-lg border bg-card p-5 shadow-sm">
            <h2 className="text-lg font-semibold">I-update ang status</h2>

            {actions.length === 0 ? (
              <p className="text-muted-foreground">
                Tapos na ang request na ito. Wala nang susunod na hakbang.
              </p>
            ) : (
              <>
                <div className="space-y-2">
                  <Label htmlFor="comment">
                    Komento para sa residente (kailangan kapag hindi aprubado)
                  </Label>
                  <Textarea
                    id="comment"
                    className="text-base"
                    rows={3}
                    placeholder="Halimbawa: Kulang ang valid ID. Pakidala ang kopya."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                </div>

                {actionError && <Notice variant="error">{actionError}</Notice>}

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  {actions.map((action) => (
                    <Button
                      key={action.to}
                      type="button"
                      size="lg"
                      variant={action.variant}
                      className="w-full sm:w-auto"
                      disabled={saving}
                      onClick={() => handleAction(action)}
                    >
                      {saving ? "Sine-save..." : action.label}
                    </Button>
                  ))}
                </div>
              </>
            )}

            {success && <Notice variant="success">{success}</Notice>}
          </div>
        </section>

        <section className="space-y-4 self-start rounded-lg border bg-card p-5 shadow-sm lg:sticky lg:top-24 lg:col-span-2">
          <h2 className="text-lg font-semibold">Timeline</h2>
          <StatusTimeline status={detail.status} history={detail.history} />
        </section>
      </div>
    </div>
  );
}
