"use client";

import { cn } from "@/lib/utils";
import {
  STATUS_CONFIG,
  STATUS_LABEL_KEYS,
  type RequestStatus,
} from "@/constants/status";
import { useT } from "@/i18n/use-t";

type StatusBadgeProps = {
  status: RequestStatus;
  className?: string;
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { t } = useT();
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium",
        config.className,
        className
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {t(STATUS_LABEL_KEYS[status])}
    </span>
  );
}
