"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { Skeleton } from "@/components/ui/skeleton";
import { StatsCards } from "@/components/admin/stats-cards";
import { RequestTable } from "@/components/admin/request-table";
import { listRequests } from "@/services/admin-requests.service";
import type { AdminRequestSummary } from "@/types/admin";

function DashboardSkeleton() {
  return (
    <div role="status" className="space-y-8">
      <span className="sr-only">Kinukuha ang mga request...</span>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="space-y-3 rounded-lg border bg-card p-5">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-8 w-12" />
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Skeleton className="h-12 flex-1" />
          <Skeleton className="h-12 sm:w-56" />
        </div>
        <div className="overflow-hidden rounded-lg border bg-card">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 border-b p-4 last:border-b-0"
            >
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 flex-1" />
              <Skeleton className="h-6 w-24 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdminDashboard() {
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
          setError(
            err instanceof Error ? err.message : "May nangyaring problema."
          );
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

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold">Mga request</h1>
        <p className="text-muted-foreground">
          Suriin ang mga request ng mga residente at i-update ang status nila.
        </p>
      </div>

      {loading && <DashboardSkeleton />}

      {error && (
        <div className="space-y-3">
          <Notice variant="error">{error}</Notice>
          <Button
            type="button"
            variant="outline"
            onClick={() => window.location.reload()}
          >
            Subukan ulit
          </Button>
        </div>
      )}

      {!loading && !error && (
        <>
          <StatsCards requests={requests} />
          <RequestTable requests={requests} />
        </>
      )}
    </>
  );
}
