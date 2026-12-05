"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, ClipboardList, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Notice } from "@/components/ui/notice";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { StatusBadge } from "@/components/requests/status-badge";
import { StatusTimeline } from "@/components/requests/status-timeline";
import { useAuth } from "@/hooks/use-auth";
import { formatDate } from "@/lib/format";
import { listMyRequests } from "@/services/my-requests.service";
import { getRequestByReference } from "@/services/requests.service";
import type { MyRequestSummary } from "@/types/my-request";
import type { TrackedRequest } from "@/types/request";

function MyRequestCard({ request }: { request: MyRequestSummary }) {
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<TrackedRequest | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const panelId = `timeline-${request.referenceNo}`;

  async function toggle() {
    const next = !open;
    setOpen(next);

    // Kukunin lang ang timeline sa unang pagbukas
    if (next && !detail) {
      setLoading(true);
      setError("");
      try {
        const data = await getRequestByReference(request.referenceNo);
        if (data) {
          setDetail(data);
        } else {
          setError("Hindi makuha ang timeline ng request na ito.");
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "May nangyaring problema."
        );
      } finally {
        setLoading(false);
      }
    }
  }

  return (
    <li className="rounded-xl border bg-card shadow-sm">
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold">{request.documentName}</h2>
            <p className="text-sm text-muted-foreground">
              Reference number: {request.referenceNo}
            </p>
            <p className="text-sm text-muted-foreground">
              Isinumite noong {formatDate(request.createdAt)}
            </p>
          </div>
          <StatusBadge status={request.status} />
        </div>

        <Button
          type="button"
          variant="outline"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={toggle}
        >
          {open ? "Itago ang timeline" : "Tingnan ang timeline"}
          {open ? (
            <ChevronUp aria-hidden="true" className="size-4" />
          ) : (
            <ChevronDown aria-hidden="true" className="size-4" />
          )}
        </Button>
      </div>

      {open && (
        <div id={panelId} className="border-t p-5">
          {loading && (
            <div
              role="status"
              className="flex items-center gap-2 text-muted-foreground"
            >
              <Spinner />
              Kinukuha ang timeline...
            </div>
          )}
          {error && <Notice variant="error">{error}</Notice>}
          {detail && (
            <StatusTimeline status={detail.status} history={detail.history} />
          )}
        </div>
      )}
    </li>
  );
}

function ListSkeleton() {
  return (
    <div role="status" className="space-y-4">
      <span className="sr-only">Kinukuha ang mga request mo...</span>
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
          setError(
            err instanceof Error ? err.message : "May nangyaring problema."
          );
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
        title="Mag-login para makita ang mga request mo"
        description="Ang mga request na gagawin mo habang naka-login ay maitatala rito, kasama ang status ng bawat isa."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/login">Mag-login</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/register">Gumawa ng account</Link>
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
        <Notice variant="error">{error}</Notice>
        <Button
          type="button"
          variant="outline"
          onClick={() => window.location.reload()}
        >
          Subukan ulit
        </Button>
      </div>
    );
  }

  if (requests.length === 0) {
    return (
      <EmptyState
        icon={Inbox}
        title="Wala ka pang request"
        description="Kapag nag-request ka habang naka-login, lalabas dito ang lahat ng request mo at ang status nila. Hindi lalabas dito ang mga request na ginawa mo bago ka nag-login."
        action={
          <Button asChild>
            <Link href="/requests/new">Mag-request ng dokumento</Link>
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
