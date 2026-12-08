"use client";

import { useEffect, useState } from "react";
import { Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Notice } from "@/components/ui/notice";
import { Skeleton } from "@/components/ui/skeleton";
import { AnnouncementForm } from "@/components/admin/announcement-form";
import type { MessageKey } from "@/i18n/messages";
import { useT } from "@/i18n/use-t";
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
  const { t, locale } = useT();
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
          submitLabel={t("ann.saveChanges")}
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
            {t("ann.postedOn", { date: formatDate(item.createdAt, locale) })}
          </p>
        </div>
        {item.isPublished ? (
          <span className="inline-flex items-center rounded-full border border-green-200 bg-green-100 px-3 py-1 text-sm font-medium text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200">
            {t("ann.badge.published")}
          </span>
        ) : (
          <span className="inline-flex items-center rounded-full border bg-muted px-3 py-1 text-sm font-medium text-muted-foreground">
            {t("ann.badge.hidden")}
          </span>
        )}
      </div>

      <p className="whitespace-pre-line break-words">{item.body}</p>

      {confirming ? (
        <div
          role="group"
          aria-label={t("ann.confirm.label")}
          className="space-y-3 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-950"
        >
          <p className="font-medium text-red-900 dark:text-red-100">
            {t("ann.confirm.text")}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              variant="destructive"
              disabled={busy}
              onClick={() => withBusy(() => onDelete(item.id))}
            >
              {busy ? t("ann.confirm.deleting") : t("ann.confirm.yes")}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={() => setConfirming(false)}
            >
              {t("ann.confirm.no")}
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
            {t("ann.edit")}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() =>
              withBusy(() => onTogglePublished(item.id, !item.isPublished))
            }
          >
            {item.isPublished ? t("ann.hide") : t("ann.publish")}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => setConfirming(true)}
          >
            {t("ann.delete")}
          </Button>
        </div>
      )}
    </li>
  );
}

export function AnnouncementsManager() {
  const { t, tMessage } = useT();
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
        setLoadError(err instanceof Error ? err.message : "error.generic");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadKey]);

  // Ang successMessage ay susi ng salin; isinasalin kapag ipinapakita
  async function run(action: () => Promise<void>, successMessage: MessageKey) {
    setActionError("");
    setSuccess("");

    try {
      await action();
      setSuccess(successMessage);
      setReloadKey((key) => key + 1);
      return true;
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "error.generic");
      return false;
    }
  }

  const handleCreate = (values: AnnouncementFormValues) =>
    run(() => createAnnouncement(values), "ann.msg.created");

  const handleUpdate = (id: string, values: AnnouncementFormValues) =>
    run(() => updateAnnouncement(id, values), "ann.msg.updated");

  const handleTogglePublished = (id: string, next: boolean) =>
    run(
      () => setAnnouncementPublished(id, next),
      next ? "ann.msg.published" : "ann.msg.hidden"
    );

  const handleDelete = (id: string) =>
    run(() => deleteAnnouncement(id), "ann.msg.deleted");

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold">{t("ann.title")}</h1>
        <p className="text-muted-foreground">{t("ann.subtitle")}</p>
      </div>

      {actionError && <Notice variant="error">{tMessage(actionError)}</Notice>}
      {success && <Notice variant="success">{tMessage(success)}</Notice>}

      <section
        aria-labelledby="new-announcement-heading"
        className="space-y-4 rounded-lg border bg-card p-5 shadow-sm sm:p-6"
      >
        <h2 id="new-announcement-heading" className="text-lg font-semibold">
          {t("ann.add")}
        </h2>
        <AnnouncementForm
          idPrefix="new"
          submitLabel={t("ann.post")}
          resetOnSuccess
          onSubmit={handleCreate}
        />
      </section>

      <section aria-labelledby="all-announcements-heading" className="space-y-4">
        <h2 id="all-announcements-heading" className="text-lg font-semibold">
          {t("ann.all")}
        </h2>

        {loading ? (
          <div role="status" className="space-y-4">
            <span className="sr-only">{t("ann.loading")}</span>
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
            <Notice variant="error">{tMessage(loadError)}</Notice>
            <Button
              type="button"
              variant="outline"
              onClick={() => window.location.reload()}
            >
              {t("common.retry")}
            </Button>
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            icon={Megaphone}
            title={t("ann.empty.title")}
            description={t("ann.empty.body")}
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
