"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, Inbox, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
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

  function clearFilters() {
    setSearch("");
    setStatusFilter("all");
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1 space-y-1">
          <Label htmlFor="search" className="sr-only">
            Hanapin ang request
          </Label>
          <Input
            id="search"
            className="h-12 bg-card text-base"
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
            className="h-12 w-full rounded-md border border-input bg-card px-3 text-base sm:w-56"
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
        <EmptyState
          icon={Inbox}
          title="Wala pang request"
          description="Lalabas dito ang mga request ng mga residente sa sandaling may mag-submit. Maaari mo itong subukan sa pahina ng Mag-request."
          action={
            <Button asChild variant="outline">
              <Link href="/requests/new">Pumunta sa form ng request</Link>
            </Button>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title="Walang tumugma sa hinahanap mo"
          description="Subukan ang ibang pangalan, reference number, o status."
          action={
            <Button type="button" variant="outline" onClick={clearFilters}>
              I-clear ang paghahanap
            </Button>
          }
        />
      ) : (
        <>
          <p aria-live="polite" className="text-sm text-muted-foreground">
            Ipinapakita ang {filtered.length} sa {requests.length} na request.
          </p>

          {/* Table para sa malalaking screen */}
          <div className="hidden overflow-x-auto rounded-lg border bg-card shadow-sm lg:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Listahan ng mga request</caption>
              <thead className="border-b bg-surface text-muted-foreground">
                <tr>
                  <th scope="col" className="p-4 font-medium">
                    Reference
                  </th>
                  <th scope="col" className="p-4 font-medium">
                    Pangalan
                  </th>
                  <th scope="col" className="p-4 font-medium">
                    Dokumento
                  </th>
                  <th scope="col" className="p-4 font-medium">
                    Petsa
                  </th>
                  <th scope="col" className="p-4 font-medium">
                    Status
                  </th>
                  <th scope="col" className="p-4">
                    <span className="sr-only">Aksyon</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map((r) => (
                  <tr key={r.id} className="transition-colors hover:bg-surface">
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

          {/* Listahan ng card para sa tablet at phone */}
          <ul className="space-y-3 lg:hidden">
            {filtered.map((r) => (
              <li
                key={r.id}
                className="space-y-3 rounded-lg border bg-card p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-base font-semibold">{r.fullName}</p>
                    <p className="text-sm text-muted-foreground">
                      {r.documentName}
                    </p>
                  </div>
                  <StatusBadge status={r.status} />
                </div>

                <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
                  <span>{r.referenceNo}</span>
                  <span>{formatDate(r.createdAt)}</span>
                </div>

                <Button asChild variant="outline" className="w-full">
                  <Link href={`/admin/requests/${r.id}`}>
                    Suriin
                    <ChevronRight aria-hidden="true" className="size-4" />
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
