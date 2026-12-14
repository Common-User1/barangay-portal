"use client";

import {
  CircleCheck,
  CircleX,
  ClipboardList,
  Clock,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { REQUEST_STATUS } from "@/constants/status";
import type { MessageKey } from "@/i18n/messages";
import { useT } from "@/i18n/use-t";
import type { AdminRequestSummary } from "@/types/admin";

type StatsCardsProps = {
  requests: AdminRequestSummary[];
};

type Stat = {
  labelKey: MessageKey;
  value: number;
  icon: LucideIcon;
  tone: string;
};

export function StatsCards({ requests }: StatsCardsProps) {
  const { t } = useT();

  const count = (...statuses: string[]) =>
    requests.filter((r) => statuses.includes(r.status)).length;

  const stats: Stat[] = [
    {
      labelKey: "stats.total",
      value: requests.length,
      icon: ClipboardList,
      tone: "bg-primary-soft text-primary",
    },
    {
      labelKey: "stats.waiting",
      value: count(
        REQUEST_STATUS.SUBMITTED,
        REQUEST_STATUS.UNDER_REVIEW,
        REQUEST_STATUS.NEEDS_INFO
      ),
      icon: Clock,
      tone: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
    },
    {
      labelKey: "stats.approved",
      value: count(
        REQUEST_STATUS.APPROVED,
        REQUEST_STATUS.READY_FOR_PICKUP,
        REQUEST_STATUS.RELEASED
      ),
      icon: CircleCheck,
      tone: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
    },
    {
      labelKey: "stats.rejected",
      value: count(REQUEST_STATUS.REJECTED),
      icon: CircleX,
      tone: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
    },
  ];

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <li
            key={stat.labelKey}
            className="flex items-center justify-between gap-4 rounded-lg border bg-card p-5 shadow-sm"
          >
            <div>
              <p className="text-sm text-muted-foreground">
                {t(stat.labelKey)}
              </p>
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
