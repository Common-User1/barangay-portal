"use client";

import { useT } from "@/i18n/use-t";
import { getDueState, type DueFields } from "@/lib/due-state";
import { formatDueDate } from "@/lib/working-days";
import { cn } from "@/lib/utils";

// Maliit na indikasyon ng takdang oras para sa mga listahan. Hindi kulay lang ang basehan: may teksto rin.
export function DueChip({
  request,
  hideEmpty = false,
}: {
  request: DueFields;
  hideEmpty?: boolean;
}) {
  const { t, locale } = useT();
  const { state } = getDueState(request);

  if (state === "none") {
    return hideEmpty ? null : <span className="text-muted-foreground">-</span>;
  }

  const LABELS = {
    overdue: t("due.chip.overdue"),
    due_soon: t("due.soon"),
    on_track: t("due.onTrack"),
    paused: t("due.chip.paused"),
    not_started: t("due.chip.notStarted"),
  } as const;

  const TONES = {
    overdue:
      "border-red-200 bg-red-100 text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200",
    due_soon:
      "border-amber-200 bg-amber-100 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200",
    on_track:
      "border-green-200 bg-green-100 text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200",
    paused:
      "border-blue-200 bg-blue-100 text-blue-800 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-200",
    not_started: "border bg-muted text-muted-foreground",
  } as const;

  const showDate =
    request.dueAt &&
    (state === "overdue" || state === "due_soon" || state === "on_track");

  return (
    <span
      className={cn(
        "inline-flex flex-col rounded-md border px-2 py-1 text-xs font-medium",
        TONES[state]
      )}
    >
      <span>{LABELS[state]}</span>
      {showDate && request.dueAt && (
        <span className="font-normal">{formatDueDate(request.dueAt, locale)}</span>
      )}
    </span>
  );
}
