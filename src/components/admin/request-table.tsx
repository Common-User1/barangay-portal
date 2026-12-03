"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StatusBadge } from "@/components/requests/status-badge";
import { STATUS_CONFIG, type RequestStatus } from "@/constants/status";
import { formatDate } from "@/lib/format";
import type { AdminRequestSummary } from "@/types/admin";

type RequestTableProps = {
  requests: AdminRequestSummary[];
};

const STATUSES = Object.keys(STATUS_CONFIG) as RequestStatus[];

export function RequestTable({ requests }: RequestTableProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<RequestStatus | "all">(
    "all"
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return requests.filter((r) => {
      const matchesStatus = statusFilter === "all" || r.status === statusFilter;
      const matchesSearch =
        term === "" ||
        r.referenceNo.toLowerCase().includes(term) ||
        r.fullName.toLowerCase().includes(term) ||
        r.documentName.toLowerCase().includes(term);

      return matchesStatus && matchesSearch;
    });
  }, [requests, search, statusFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1 space-y-1">
          <Label htmlFor="search" className="sr-only">
            Hanapin ang request
          </Label>
          <Input
            id="search"
            className="h-12 text-base"
            placeholder="Hanapin ayon sa pangalan, reference number, o dokumento"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="status-filter" className="sr-only">
            I-filter ayon sa status
          </Label>
          <select
            id="status-filter"
            className="h-12 w-full rounded-md border bg-card px-3 text-base sm:w-56"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as RequestStatus | "all")
            }
          >
            <option value="all">Lahat ng status</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {STATUS_CONFIG[status].label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {requests.length === 0 ? (
        <p className="rounded-lg border p-8 text-center text-muted-foreground">
          Wala pang request. Lalabas dito ang mga request kapag may nag-submit.
        </p>
      ) : filtered.length === 0 ? (
        <p className="rounded-lg border p-8 text-center text-muted-foreground">
          Walang tumugma sa hinahanap mo. Subukan ang ibang salita o status.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg border bg-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-surface text-muted-foreground">
              <tr>
                <th className="p-4 font-medium">Reference</th>
                <th className="p-4 font-medium">Pangalan</th>
                <th className="p-4 font-medium">Dokumento</th>
                <th className="p-4 font-medium">Petsa</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4">
                  <span className="sr-only">Aksyon</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td className="whitespace-nowrap p-4 font-medium">
                    {r.referenceNo}
                  </td>
                  <td className="p-4">{r.fullName}</td>
                  <td className="p-4">{r.documentName}</td>
                  <td className="whitespace-nowrap p-4">
                    {formatDate(r.createdAt)}
                  </td>
                  <td className="p-4">
                    <StatusBadge status={r.status} />
                  </td>
                  <td className="p-4 text-right">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/admin/requests/${r.id}`}>Suriin</Link>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
