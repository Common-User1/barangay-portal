"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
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
    return (
      <p role="status" className="text-muted-foreground">
        Kinukuha ang request...
      </p>
    );
  }

  if (loadError) {
    return (
      <p role="alert" className="text-sm text-destructive">
        {loadError}
      </p>
    );
  }

  if (!detail) {
    return (
      <div className="space-y-3">
        <p className="text-foreground">Walang nahanap na request.</p>
        <Button asChild variant="outline">
          <Link href="/admin">Bumalik sa listahan</Link>
        </Button>
      </div>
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

                {actionError && (
                  <p role="alert" className="text-sm text-destructive">
                    {actionError}
                  </p>
                )}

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

            {success && (
              <p role="status" className="text-sm text-green-700">
                {success}
              </p>
            )}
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