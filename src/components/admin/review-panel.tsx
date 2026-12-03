"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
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

function ReviewSkeleton() {
  return (
    <div role="status" className="space-y-6">
      <span className="sr-only">Kinukuha ang request...</span>
      <Skeleton className="h-4 w-36" />
      <div className="flex items-start justify-between gap-3">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-7 w-24 rounded-full" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="space-y-px overflow-hidden rounded-lg border bg-card">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="flex gap-4 border-b p-4 last:border-b-0">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 flex-1" />
              </div>
            ))}
          </div>
          <Skeleton className="h-40 w-full" />
        </div>
        <Skeleton className="h-80 w-full" />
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
      <Link href="/admin" className="text-sm text-primary hover:underline">
        Bumalik sa listahan
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-2xl font-bold">{detail.documentName}</h1>
        <StatusBadge status={detail.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-6">
          <dl className="divide-y rounded-lg border bg-card">
            {rows.map((row) => (
              <div key={row.label} className="grid grid-cols-3 gap-2 p-4">
                <dt className="text-sm text-muted-foreground">{row.label}</dt>
                <dd className="col-span-2 text-base font-medium">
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

          <div className="space-y-4 rounded-lg border bg-card p-5">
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

                <div className="flex flex-wrap gap-3">
                  {actions.map((action) => (
                    <Button
                      key={action.to}
                      type="button"
                      size="lg"
                      variant={action.variant}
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

        <section className="space-y-4 rounded-lg border bg-card p-5">
          <h2 className="text-lg font-semibold">Timeline</h2>
          <StatusTimeline status={detail.status} history={detail.history} />
        </section>
      </div>
    </div>
  );
}
