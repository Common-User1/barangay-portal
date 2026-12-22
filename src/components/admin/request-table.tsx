"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, Inbox, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DueChip } from "@/components/admin/due-chip";
import { StatusBadge } from "@/components/requests/status-badge";
import { STATUS_LABEL_KEYS, type RequestStatus } from "@/constants/status";
import { useT } from "@/i18n/use-t";
import { formatDate } from "@/lib/format";
import {
  compareByUrgency,
  matchesView,
  REQUEST_VIEWS,
  type RequestView,
} from "@/lib/request-views";
import type { AdminRequestSummary } from "@/types/admin";

type RequestTableProps = {
  requests: AdminRequestSummary[];
  // Panimulang filter (galing sa ?view=... ng link)
  initialView?: RequestView;
};

const STATUSES = Object.keys(STATUS_LABEL_KEYS) as RequestStatus[];

const SPECIAL_VIEWS: RequestView[] = ["needs_action", "due_soon", "overdue", "ready"];

export function RequestTable({
  requests,
  initialView = "all",
}: RequestTableProps) {
  const { t, locale } = useT();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<RequestStatus | RequestView>(
    initialView
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    const now = new Date();
    const isView = (REQUEST_VIEWS as readonly string[]).includes(statusFilter);

    const result = requests.filter((r) => {
      const matchesStatus = isView
        ? matchesView(r, statusFilter as RequestView, now)
        : r.status === statusFilter;
      const matchesSearch =
        term === "" ||
        r.referenceNo.toLowerCase().includes(term) ||
        r.fullName.toLowerCase().includes(term) ||
        r.documentName.toLowerCase().includes(term);

      return matchesStatus && matchesSearch;
    });

    // Ang mga espesyal na view ay nakaayos ayon sa pagkaapurahan
    return isView && statusFilter !== "all"
      ? [...result].sort((a, b) => compareByUrgency(a, b, now))
      : result;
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
            {t("table.search.label")}
          </Label>
          <Input
            id="search"
            className="h-12 bg-card text-base"
            placeholder={t("table.search.placeholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="status-filter" className="sr-only">
            {t("table.filter.label")}
          </Label>
          <select
            id="status-filter"
            className="h-12 w-full rounded-md border border-input bg-card px-3 text-base sm:w-56"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as RequestStatus | RequestView)
            }
          >
            <option value="all">{t("table.filter.all")}</option>
            {SPECIAL_VIEWS.map((view) => (
              <option key={view} value={view}>
                {t(`view.${view}` as "view.overdue")}
              </option>
            ))}
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {t(STATUS_LABEL_KEYS[status])}
              </option>
            ))}
          </select>
        </div>
      </div>

      {requests.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title={t("table.empty.title")}
          description={t("table.empty.body")}
          action={
            <Button asChild variant="outline">
              <Link href="/requests/new">{t("table.empty.action")}</Link>
            </Button>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title={t("table.noMatch.title")}
          description={t("table.noMatch.body")}
          action={
            <Button type="button" variant="outline" onClick={clearFilters}>
              {t("table.noMatch.action")}
            </Button>
          }
        />
      ) : (
        <>
          <p aria-live="polite" className="text-sm text-muted-foreground">
            {t("table.count", {
              shown: filtered.length,
              total: requests.length,
            })}
          </p>

          {/* Table para sa malalaking screen */}
          <div className="hidden overflow-x-auto rounded-lg border bg-card shadow-sm lg:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">{t("table.caption")}</caption>
              <thead className="border-b bg-surface text-muted-foreground">
                <tr>
                  <th scope="col" className="p-4 font-medium">
                    {t("table.col.reference")}
                  </th>
                  <th scope="col" className="p-4 font-medium">
                    {t("table.col.name")}
                  </th>
                  <th scope="col" className="p-4 font-medium">
                    {t("table.col.document")}
                  </th>
                  <th scope="col" className="p-4 font-medium">
                    {t("table.col.date")}
                  </th>
                  <th scope="col" className="p-4 font-medium">
                    {t("table.col.due")}
                  </th>
                  <th scope="col" className="p-4 font-medium">
                    {t("table.col.status")}
                  </th>
                  <th scope="col" className="p-4">
                    <span className="sr-only">{t("table.col.action")}</span>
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
                      {formatDate(r.createdAt, locale)}
                    </td>
                    <td className="p-4">
                      <DueChip request={r} />
                    </td>
                    <td className="p-4">
                      <StatusBadge status={r.status} />
                    </td>
                    <td className="p-4 text-right">
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/admin/requests/${r.id}`}>
                          {t("table.review")}
                        </Link>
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
                  <span>{formatDate(r.createdAt, locale)}</span>
                </div>

                <DueChip request={r} hideEmpty />

                <Button asChild variant="outline" className="w-full">
                  <Link href={`/admin/requests/${r.id}`}>
                    {t("table.review")}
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
