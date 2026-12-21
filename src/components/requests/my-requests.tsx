"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, ClipboardList, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Notice } from "@/components/ui/notice";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { ActionRequiredPanel } from "@/components/requests/action-required-panel";
import { PickupInfo } from "@/components/requests/pickup-info";
import { StatusBadge } from "@/components/requests/status-badge";
import { StatusTimeline } from "@/components/requests/status-timeline";
import { useAuth } from "@/hooks/use-auth";
import { useT } from "@/i18n/use-t";
import { formatDate } from "@/lib/format";
import { listMyRequests } from "@/services/my-requests.service";
import { getRequestByReference } from "@/services/requests.service";
import type { MyRequestSummary } from "@/types/my-request";
import type { TrackedRequest } from "@/types/request";

function MyRequestCard({ request }: { request: MyRequestSummary }) {
  const { t, tMessage, locale } = useT();
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<TrackedRequest | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const panelId = `timeline-${request.referenceNo}`;
  // Ang pinakabagong status kapag nakuha na ang detalye (maaaring nagbago pagkatapos magpadala ng file)
  const status = detail?.status ?? request.status;

  async function loadDetail() {
    setLoading(true);
    setError("");
    try {
      const data = await getRequestByReference(request.referenceNo);
      if (data) {
        setDetail(data);
      } else {
        setError("myreq.timelineError");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "error.generic");
    } finally {
      setLoading(false);
    }
  }

  async function toggle() {
    const next = !open;
    setOpen(next);

    // Kukunin lang ang timeline sa unang pagbukas
    if (next && !detail) {
      await loadDetail();
    }
  }

  async function handleSent() {
    setNotice("action.required.done");
    await loadDetail();
  }

  return (
    <li className="rounded-xl border bg-card shadow-sm">
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold">{request.documentName}</h2>
            <p className="text-sm text-muted-foreground">
              {t("common.referenceLine", { ref: request.referenceNo })}
            </p>
            <p className="text-sm text-muted-foreground">
              {t("myreq.submittedOn", {
                date: formatDate(request.createdAt, locale),
              })}
            </p>
          </div>
          <StatusBadge status={status} />
        </div>

        <Button
          type="button"
          variant="outline"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={toggle}
        >
          {open ? t("myreq.hide") : t("myreq.show")}
          {open ? (
            <ChevronUp aria-hidden="true" className="size-4" />
          ) : (
            <ChevronDown aria-hidden="true" className="size-4" />
          )}
        </Button>
      </div>

      {open && (
        <div id={panelId} className="space-y-4 border-t p-5">
          {loading && (
            <div
              role="status"
              className="flex items-center gap-2 text-muted-foreground"
            >
              <Spinner />
              {t("myreq.timelineLoading")}
            </div>
          )}
          {error && <Notice variant="error">{tMessage(error)}</Notice>}
          {notice && <Notice variant="success">{tMessage(notice)}</Notice>}
          {detail && (
            <StatusTimeline status={detail.status} history={detail.history} />
          )}
          {detail && (
            <PickupInfo
              referenceNo={request.referenceNo}
              status={detail.status}
            />
          )}
          {detail?.status === "needs_info" && (
            <ActionRequiredPanel
              referenceNo={request.referenceNo}
              isOwner
              onDone={handleSent}
            />
          )}
        </div>
      )}
    </li>
  );
}

function ListSkeleton() {
  const { t } = useT();

  return (
    <div role="status" className="space-y-4">
      <span className="sr-only">{t("myreq.loading")}</span>
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="space-y-3 rounded-xl border bg-card p-5 shadow-sm"
        >
          <div className="flex justify-between gap-3">
            <div className="space-y-2">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-40" />
            </div>
            <Skeleton className="h-7 w-24 rounded-full" />
          </div>
          <Skeleton className="h-10 w-44" />
        </div>
      ))}
    </div>
  );
}

export function MyRequests() {
  const { t, tMessage } = useT();
  const { profile, loading: authLoading } = useAuth();
  const userId = profile?.id;

  const [requests, setRequests] = useState<MyRequestSummary[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading || !userId) return;
    let active = true;

    async function load() {
      try {
        const data = await listMyRequests();
        if (active) setRequests(data);
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "error.generic");
        }
      } finally {
        if (active) setDataLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [authLoading, userId]);

  if (authLoading) {
    return <ListSkeleton />;
  }

  if (!profile) {
    return (
      <EmptyState
        icon={ClipboardList}
        title={t("myreq.login.title")}
        description={t("myreq.login.body")}
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/login">{t("nav.login")}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/register">{t("nav.register")}</Link>
            </Button>
          </div>
        }
      />
    );
  }

  if (dataLoading) {
    return <ListSkeleton />;
  }

  if (error) {
    return (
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
    );
  }

  if (requests.length === 0) {
    return (
      <EmptyState
        icon={Inbox}
        title={t("myreq.empty.title")}
        description={t("myreq.empty.body")}
        action={
          <Button asChild>
            <Link href="/requests/new">{t("common.requestDocument")}</Link>
          </Button>
        }
      />
    );
  }

  return (
    <ul className="space-y-4">
      {requests.map((request) => (
        <MyRequestCard key={request.referenceNo} request={request} />
      ))}
    </ul>
  );
}
