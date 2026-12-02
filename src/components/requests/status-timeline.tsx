import { cn } from "@/lib/utils";
import {
  REQUEST_STATUS,
  STATUS_CONFIG,
  STATUS_FLOW,
  type RequestStatus,
} from "@/constants/status";
import type { TrackedHistoryEntry } from "@/types/request";

type StatusTimelineProps = {
  status: RequestStatus;
  history: TrackedHistoryEntry[];
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("fil-PH", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function StatusTimeline({ status, history }: StatusTimelineProps) {
  // Kapag rejected, hihinto ang timeline sa "Hindi naaprubahan"
    // Isama lang ang "Sinusuri" kung dumaan talaga rito ang request
  const wasReviewed = history.some(
    (h) => h.status === REQUEST_STATUS.UNDER_REVIEW
  );

  const steps: RequestStatus[] =
    status === REQUEST_STATUS.REJECTED
      ? [
          REQUEST_STATUS.SUBMITTED,
          ...(wasReviewed ? [REQUEST_STATUS.UNDER_REVIEW] : []),
          REQUEST_STATUS.REJECTED,
        ]
      : STATUS_FLOW;

  const currentIndex = steps.indexOf(status);

  return (
    <ol aria-label="Timeline ng request">
      {steps.map((step, index) => {
        const config = STATUS_CONFIG[step];
        const entry = [...history].reverse().find((h) => h.status === step);
        const isDone = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isRejected = step === REQUEST_STATUS.REJECTED;
        const isLast = index === steps.length - 1;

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
                  isDone ? "bg-green-600" : "bg-gray-200"
                )}
              />
            )}

            <div
              className={cn(
                "z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-base font-semibold",
                isDone && "border-green-600 bg-green-600 text-white",
                isCurrent &&
                  !isRejected &&
                  "border-blue-600 bg-blue-600 text-white",
                isCurrent && isRejected && "border-red-600 bg-red-600 text-white",
                !isDone && !isCurrent && "border-gray-300 bg-white text-gray-400"
              )}
            >
              {isDone ? "✓" : isRejected ? "✕" : index + 1}
            </div>

            <div className="space-y-1 pt-1.5">
              <p
                className={cn(
                  "text-base",
                  isCurrent ? "font-semibold" : "text-gray-500"
                )}
              >
                {config.label}
              </p>
              {(isDone || isCurrent) && (
                <p className="text-sm text-gray-600">{config.description}</p>
              )}
              {entry && (
                <p className="text-sm text-gray-500">
                  {formatDate(entry.createdAt)}
                </p>
              )}
              {entry?.comment && (
                <p className="rounded-md bg-gray-50 p-3 text-sm text-gray-700">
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