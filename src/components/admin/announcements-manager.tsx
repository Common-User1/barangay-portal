"use client";

import { useEffect, useState } from "react";
import { Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Notice } from "@/components/ui/notice";
import { Skeleton } from "@/components/ui/skeleton";
import { AnnouncementForm } from "@/components/admin/announcement-form";
import { formatDate } from "@/lib/format";
import {
  createAnnouncement,
  deleteAnnouncement,
  listAllAnnouncements,
  setAnnouncementPublished,
  updateAnnouncement,
} from "@/services/announcements.service";
import type { AnnouncementFormValues } from "@/lib/validations/announcement";
import type { Announcement } from "@/types/announcement";

type ItemProps = {
  item: Announcement;
  onUpdate: (id: string, values: AnnouncementFormValues) => Promise<boolean>;
  onTogglePublished: (id: string, next: boolean) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
};

function AnnouncementItem({
  item,
  onUpdate,
  onTogglePublished,
  onDelete,
}: ItemProps) {
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);

  async function withBusy(action: () => Promise<boolean>) {
    setBusy(true);
    const ok = await action();
    setBusy(false);
    return ok;
  }

  if (editing) {
    return (
      <li className="rounded-lg border bg-card p-5 shadow-sm">
        <AnnouncementForm
          idPrefix={`edit-${item.id}`}
          defaultValues={{
            title: item.title,
            body: item.body,
            isPublished: item.isPublished,
          }}
          submitLabel="I-save ang pagbabago"
          onCancel={() => setEditing(false)}
          onSubmit={async (values) => {
            const ok = await withBusy(() => onUpdate(item.id, values));
            if (ok) setEditing(false);
            return ok;
          }}
        />
      </li>
    );
  }

  return (
    <li className="space-y-4 rounded-lg border bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <p className="text-sm text-muted-foreground">
            Na-post noong {formatDate(item.createdAt)}
          </p>
        </div>
        {item.isPublished ? (
          <span className="inline-flex items-center rounded-full border border-green-200 bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
            Nakalathala
          </span>
        ) : (
          <span className="inline-flex items-center rounded-full border bg-muted px-3 py-1 text-sm font-medium text-muted-foreground">
            Nakatago
          </span>
        )}
      </div>

      <p className="whitespace-pre-line break-words">{item.body}</p>

      {confirming ? (
        <div
          role="group"
          aria-label="Kumpirmahin ang pagbura"
          className="space-y-3 rounded-lg border border-red-200 bg-red-50 p-4"
        >
          <p className="font-medium text-red-900">
            Sigurado ka bang buburahin ang abisong ito? Hindi na ito maibabalik.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              variant="destructive"
              disabled={busy}
              onClick={() => withBusy(() => onDelete(item.id))}
            >
              {busy ? "Binubura..." : "Oo, burahin"}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={() => setConfirming(false)}
            >
              Huwag
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => setEditing(true)}
          >
            I-edit
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() =>
              withBusy(() => onTogglePublished(item.id, !item.isPublished))
            }
          >
            {item.isPublished ? "Itago sa publiko" : "Ilathala"}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => setConfirming(true)}
          >
            Burahin
          </Button>
        </div>
      )}
    </li>
  );
}

export function AnnouncementsManager() {
  const [items, setItems] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [actionError, setActionError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    listAllAnnouncements()
      .then((data) => {
        if (!active) return;
        setItems(data);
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
  }, [reloadKey]);

  async function run(action: () => Promise<void>, message: string) {
    setActionError("");
    setSuccess("");

    try {
      await action();
      setSuccess(message);
      setReloadKey((key) => key + 1);
      return true;
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "May nangyaring problema."
      );
      return false;
    }
  }

  const handleCreate = (values: AnnouncementFormValues) =>
    run(() => createAnnouncement(values), "Naipost na ang abiso.");

  const handleUpdate = (id: string, values: AnnouncementFormValues) =>
    run(() => updateAnnouncement(id, values), "Na-save ang mga pagbabago.");

  const handleTogglePublished = (id: string, next: boolean) =>
    run(
      () => setAnnouncementPublished(id, next),
      next
        ? "Nailathala na ang abiso."
        : "Naitago na ang abiso sa publiko."
    );

  const handleDelete = (id: string) =>
    run(() => deleteAnnouncement(id), "Nabura na ang abiso.");

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold">Mga abiso</h1>
        <p className="text-muted-foreground">
          Mag-post ng mga abiso para sa mga residente. Ang nailathala ay
          makikita sa unang pahina.
        </p>
      </div>

      {actionError && <Notice variant="error">{actionError}</Notice>}
      {success && <Notice variant="success">{success}</Notice>}

      <section
        aria-labelledby="new-announcement-heading"
        className="space-y-4 rounded-lg border bg-card p-5 shadow-sm sm:p-6"
      >
        <h2 id="new-announcement-heading" className="text-lg font-semibold">
          Magdagdag ng abiso
        </h2>
        <AnnouncementForm
          idPrefix="new"
          submitLabel="I-post ang abiso"
          resetOnSuccess
          onSubmit={handleCreate}
        />
      </section>

      <section aria-labelledby="all-announcements-heading" className="space-y-4">
        <h2 id="all-announcements-heading" className="text-lg font-semibold">
          Lahat ng abiso
        </h2>

        {loading ? (
          <div role="status" className="space-y-4">
            <span className="sr-only">Kinukuha ang mga abiso...</span>
            {Array.from({ length: 2 }).map((_, index) => (
              <div
                key={index}
                className="space-y-3 rounded-lg border bg-card p-5"
              >
                <Skeleton className="h-5 w-64" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-12 w-full" />
              </div>
            ))}
          </div>
        ) : loadError ? (
          <div className="space-y-3">
            <Notice variant="error">{loadError}</Notice>
            <Button
              type="button"
              variant="outline"
              onClick={() => window.location.reload()}
            >
              Subukan ulit
            </Button>
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            icon={Megaphone}
            title="Wala pang abiso"
            description="Gamitin ang form sa itaas para mag-post ng unang abiso. Lalabas ito sa unang pahina kapag nailathala."
          />
        ) : (
          <ul className="space-y-4">
            {items.map((item) => (
              <AnnouncementItem
                key={item.id}
                item={item}
                onUpdate={handleUpdate}
                onTogglePublished={handleTogglePublished}
                onDelete={handleDelete}
              />
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
