"use client";

import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  REQUEST_STATUS,
  STATUS_DESCRIPTION_KEYS,
  STATUS_FLOW,
  STATUS_LABEL_KEYS,
  type RequestStatus,
} from "@/constants/status";
import { useT } from "@/i18n/use-t";
import { formatDateTime } from "@/lib/format";
import type { TrackedHistoryEntry } from "@/types/request";

type StatusTimelineProps = {
  status: RequestStatus;
  history: TrackedHistoryEntry[];
};

export function StatusTimeline({ status, history }: StatusTimelineProps) {
  const { t, locale } = useT();

  // Kapag rejected, hihinto ang timeline sa "Hindi naaprubahan".
  // Isama lang ang "Sinusuri" kung dumaan talaga rito ang request.
  const wasReviewed = history.some(
    (h) =>
      h.status === REQUEST_STATUS.UNDER_REVIEW ||
      h.status === REQUEST_STATUS.NEEDS_INFO
  );

  const steps: RequestStatus[] =
    status === REQUEST_STATUS.REJECTED
      ? [
          REQUEST_STATUS.SUBMITTED,
          ...(wasReviewed ? [REQUEST_STATUS.UNDER_REVIEW] : []),
          REQUEST_STATUS.REJECTED,
        ]
      : STATUS_FLOW;

  // Ang "needs more information" ay paghinto sa hakbang ng pagsusuri, hindi hiwalay na hakbang
  const isWaitingForResident = status === REQUEST_STATUS.NEEDS_INFO;
  const positionStatus = isWaitingForResident
    ? REQUEST_STATUS.UNDER_REVIEW
    : status;
  const currentIndex = steps.indexOf(positionStatus);

  return (
    <ol aria-label={t("timeline.aria")}>
      {steps.map((step, index) => {
        const isDone = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isRejected = step === REQUEST_STATUS.REJECTED;
        const isAttention = isCurrent && isWaitingForResident;
        const isLast = index === steps.length - 1;

        // Sa hakbang ng paghihintay, ang ipinapakita ay ang status na needs_info
        const shownStatus: RequestStatus = isAttention
          ? REQUEST_STATUS.NEEDS_INFO
          : step;
        const entry = [...history]
          .reverse()
          .find((h) => h.status === shownStatus);

        return (
          <li
            key={step}
            aria-current={isCurrent ? "step" : undefined}
            className="relative flex gap-4 pb-8 last:pb-0"
          >
            {!isLast && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-5 top-10 h-[calc(100%-2.5rem)] w-0.5 -translate-x-1/2",
                  isDone ? "bg-green-700" : "bg-border"
                )}
              />
            )}

            <div
              className={cn(
                "z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-base font-semibold",
                isDone && "border-green-700 bg-green-700 text-white",
                isCurrent &&
                  !isRejected &&
                  !isAttention &&
                  "border-primary bg-primary text-primary-foreground",
                isAttention && "border-orange-700 bg-orange-700 text-white",
                isCurrent &&
                  isRejected &&
                  "border-destructive bg-destructive text-background",
                !isDone &&
                  !isCurrent &&
                  "border-input bg-card text-muted-foreground"
              )}
            >
              {isDone ? (
                <Check aria-hidden="true" className="size-5" />
              ) : isRejected ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                index + 1
              )}
            </div>

            <div className="space-y-1 pt-1.5">
              <p
                className={cn(
                  "text-base",
                  isCurrent
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground"
                )}
              >
                {t(STATUS_LABEL_KEYS[shownStatus])}
                {isDone && <span className="sr-only"> {t("step.done")}</span>}
                {isCurrent && (
                  <span className="sr-only"> {t("step.current")}</span>
                )}
              </p>
              {(isDone || isCurrent) && (
                <p className="text-sm text-muted-foreground">
                  {t(STATUS_DESCRIPTION_KEYS[shownStatus])}
                </p>
              )}
              {entry && (
                <p className="text-sm text-muted-foreground">
                  {formatDateTime(entry.createdAt, locale)}
                </p>
              )}
              {entry?.comment && (
                <p
                  className={cn(
                    "rounded-md border-l-4 bg-muted p-3 text-sm text-foreground",
                    isRejected
                      ? "border-destructive/50"
                      : isAttention
                        ? "border-orange-700/60"
                        : "border-primary/40"
                  )}
                >
                  {entry.comment}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
