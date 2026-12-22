"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronRight, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Notice } from "@/components/ui/notice";
import { Skeleton } from "@/components/ui/skeleton";
import { DueChip } from "@/components/admin/due-chip";
import { KpiCards } from "@/components/admin/kpi-cards";
import { StatusBadge } from "@/components/requests/status-badge";
import { useT } from "@/i18n/use-t";
import { formatDate } from "@/lib/format";
import {
  compareByUrgency,
  computeCounts,
  matchesView,
} from "@/lib/request-views";
import { listRequests } from "@/services/admin-requests.service";
import type { AdminRequestSummary } from "@/types/admin";

const ATTENTION_LIMIT = 5;

function OverviewSkeleton() {
  const { t } = useT();

  return (
    <div role="status" className="space-y-8">
      <span className="sr-only">{t("admin.requests.loading")}</span>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="space-y-3 rounded-lg border bg-card p-5">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-8 w-12" />
          </div>
        ))}
      </div>
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-20 w-full" />
        ))}
      </div>
    </div>
  );
}

export function AdminOverview() {
  const { t, tMessage, locale } = useT();
  const [requests, setRequests] = useState<AdminRequestSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const data = await listRequests();
        if (active) setRequests(data);
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "error.generic");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, []);

  const now = new Date();
  const counts = computeCounts(requests, now);

  // Mga kailangan pang gawan ng aksyon, pinakamaapura ang una
  const needsAttention = requests
    .filter((r) => matchesView(r, "needs_action", now))
    .sort((a, b) => compareByUrgency(a, b, now))
    .slice(0, ATTENTION_LIMIT);

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold">{t("admin.overview.title")}</h1>
        <p className="text-muted-foreground">{t("admin.overview.subtitle")}</p>
      </div>

      {loading && <OverviewSkeleton />}

      {error && (
        <div className="space-y-3">
          <Notice variant="error">{tMessage(error)}</Notice>
          <Button
            type="button"
            variant="outline"
            onClick={() => window.location.reload()}
          >
            {t("common.retry")}
          </Button>
        </div>
      )}

      {!loading && !error && (
        <>
          <KpiCards counts={counts} />

          <section aria-labelledby="attention-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 id="attention-heading" className="text-lg font-semibold">
                  {t("admin.overview.attention")}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {t("admin.overview.attentionHint")}
                </p>
              </div>
              <Button asChild variant="outline">
                <Link href="/admin/requests?view=needs_action">
                  {t("admin.overview.viewAll")}
                  <ChevronRight aria-hidden="true" className="size-4" />
                </Link>
              </Button>
            </div>

            {needsAttention.length === 0 ? (
              <EmptyState
                icon={Inbox}
                title={t("admin.overview.empty.title")}
                description={t("admin.overview.empty.body")}
              />
            ) : (
              <ul className="space-y-3">
                {needsAttention.map((r) => (
                  <li
                    key={r.id}
                    className="flex flex-col gap-3 rounded-lg border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 space-y-1">
                      <p className="truncate text-base font-semibold">
                        {r.fullName}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {r.documentName} · {r.referenceNo} ·{" "}
                        {formatDate(r.createdAt, locale)}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                      <DueChip request={r} hideEmpty />
                      <StatusBadge status={r.status} />
                      <Button asChild variant="outline">
                        <Link href={`/admin/requests/${r.id}`}>
                          {t("table.review")}
                        </Link>
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </>
  );
}
