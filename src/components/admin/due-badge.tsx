"use client";

import type { RequestStatus } from "@/constants/status";
import { useT } from "@/i18n/use-t";
import { formatDueDate, workingDaysUntil } from "@/lib/working-days";
import { cn } from "@/lib/utils";

type DueBadgeProps = {
  status: RequestStatus;
  dueAt: string | null;
  slaStartedAt: string | null;
  slaPausedAt: string | null;
};

// Wala nang bilang kapag tapos na o ibinasura ang request
const FINISHED: RequestStatus[] = ["ready_for_pickup", "released", "rejected"];

export function DueBadge({
  status,
  dueAt,
  slaStartedAt,
  slaPausedAt,
}: DueBadgeProps) {
  const { t, locale } = useT();

  if (FINISHED.includes(status)) return null;

  let tone = "border bg-muted text-muted-foreground";
  let message = t("due.notStarted");

  if (slaPausedAt) {
    tone =
      "border-blue-200 bg-blue-100 text-blue-800 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-200";
    message = t("due.paused");
  } else if (slaStartedAt && dueAt) {
    const left = workingDaysUntil(dueAt);

    if (left < 0) {
      tone =
        "border-red-200 bg-red-100 text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200";
      message = t("due.overdue", { n: Math.abs(left) });
    } else if (left <= 1) {
      tone =
        "border-amber-200 bg-amber-100 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200";
      message = t("due.soon");
    } else {
      tone =
        "border-green-200 bg-green-100 text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200";
      message = t("due.onTrack");
    }
  }

  return (
    <div className={cn("space-y-0.5 rounded-lg border p-3 text-sm", tone)}>
      <p className="font-semibold">{t("due.title")}</p>
      <p>
        {message}
        {dueAt && !slaPausedAt && slaStartedAt && (
          <> · {t("due.date", { date: formatDueDate(dueAt, locale) })}</>
        )}
      </p>
    </div>
  );
}
