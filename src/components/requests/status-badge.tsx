import { cn } from "@/lib/utils";
import { STATUS_CONFIG, type RequestStatus } from "@/constants/status";

type StatusBadgeProps = {
  status: RequestStatus;
  className?: string;
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium",
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}