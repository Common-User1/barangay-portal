"use client";

import { useEffect, useState } from "react";
import { StatsCards } from "@/components/admin/stats-cards";
import { RequestTable } from "@/components/admin/request-table";
import { listRequests } from "@/services/admin-requests.service";
import type { AdminRequestSummary } from "@/types/admin";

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

      {loading && (
        <p role="status" className="text-muted-foreground">
          Kinukuha ang mga request...
        </p>
      )}

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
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
