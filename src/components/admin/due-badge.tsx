"use client";

import type { RequestStatus } from "@/constants/status";
import { useT } from "@/i18n/use-t";
import { getDueState } from "@/lib/due-state";
import { formatDueDate } from "@/lib/working-days";
import { cn } from "@/lib/utils";

type DueBadgeProps = {
  status: RequestStatus;
  dueAt: string | null;
  slaStartedAt: string | null;
  slaPausedAt: string | null;
};

// Takdang oras sa review page. Ginagamit ang iisang kahulugan ng getDueState,
// kaya tugma sa mga bilang at filter sa Overview at sa listahan.
export function DueBadge({
  status,
  dueAt,
  slaStartedAt,
  slaPausedAt,
}: DueBadgeProps) {
  const { t, locale } = useT();
  const { state, daysLeft } = getDueState({
    status,
    dueAt,
    slaStartedAt,
    slaPausedAt,
  });

  if (state === "none") return null;

  let tone = "border bg-muted text-muted-foreground";
  let message = t("due.notStarted");

  if (state === "paused") {
    tone =
      "border-blue-200 bg-blue-100 text-blue-800 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-200";
    message = t("due.paused");
  } else if (state === "overdue") {
    tone =
      "border-red-200 bg-red-100 text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200";
    message = t("due.overdue", { n: Math.abs(daysLeft ?? 0) });
  } else if (state === "due_soon") {
    tone =
      "border-amber-200 bg-amber-100 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200";
    message = t("due.soon");
  } else if (state === "on_track") {
    tone =
      "border-green-200 bg-green-100 text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200";
    message = t("due.onTrack");
  }

  const showDate = dueAt && state !== "paused" && state !== "not_started";

  return (
    <div className={cn("space-y-0.5 rounded-lg border p-3 text-sm", tone)}>
      <p className="font-semibold">{t("due.title")}</p>
      <p>
        {message}
        {showDate && <> · {t("due.date", { date: formatDueDate(dueAt, locale) })}</>}
      </p>
    </div>
  );
}
