import {
  CircleCheck,
  CircleX,
  ClipboardList,
  Clock,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { REQUEST_STATUS } from "@/constants/status";
import type { AdminRequestSummary } from "@/types/admin";

type StatsCardsProps = {
  requests: AdminRequestSummary[];
};

type Stat = {
  label: string;
  value: number;
  icon: LucideIcon;
  tone: string;
};

export function StatsCards({ requests }: StatsCardsProps) {
  const count = (...statuses: string[]) =>
    requests.filter((r) => statuses.includes(r.status)).length;

  const stats: Stat[] = [
    {
      label: "Kabuuang request",
      value: requests.length,
      icon: ClipboardList,
      tone: "bg-primary-soft text-primary",
    },
    {
      label: "Naghihintay",
      value: count(REQUEST_STATUS.SUBMITTED, REQUEST_STATUS.UNDER_REVIEW),
      icon: Clock,
      tone: "bg-amber-100 text-amber-800",
    },
    {
      label: "Aprubado",
      value: count(REQUEST_STATUS.APPROVED, REQUEST_STATUS.READY_FOR_PICKUP),
      icon: CircleCheck,
      tone: "bg-green-100 text-green-800",
    },
    {
      label: "Hindi naaprubahan",
      value: count(REQUEST_STATUS.REJECTED),
      icon: CircleX,
      tone: "bg-red-100 text-red-800",
    },
  ];

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <li
            key={stat.label}
            className="flex items-center justify-between gap-4 rounded-lg border bg-card p-5 shadow-sm"
          >
            <div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="mt-1 text-3xl font-bold">{stat.value}</p>
            </div>
            <span
              className={cn(
                "flex size-11 shrink-0 items-center justify-center rounded-full",
                stat.tone
              )}
            >
              <Icon aria-hidden="true" className="size-5" />
            </span>
          </li>
        );
      })}
    </ul>
  );
}
