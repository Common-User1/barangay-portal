"use client";

import Link from "next/link";
import {
  CircleAlert,
  CircleCheck,
  ClipboardList,
  Clock,
  type LucideIcon,
} from "lucide-react";
import type { MessageKey } from "@/i18n/messages";
import { useT } from "@/i18n/use-t";
import { cn } from "@/lib/utils";
import type { RequestCounts, RequestView } from "@/lib/request-views";

type Kpi = {
  view: RequestView;
  labelKey: MessageKey;
  value: number;
  icon: LucideIcon;
  tone: string;
};

// Mga bilang sa Overview. Bawat card ay link sa listahan na may parehong filter,
// kaya ang bilang ay laging katumbas ng bilang ng mga lumalabas sa listahan.
export function KpiCards({ counts }: { counts: RequestCounts }) {
  const { t } = useT();

  const items: Kpi[] = [
    {
      view: "needs_action",
      labelKey: "kpi.needsAction",
      value: counts.needsAction,
      icon: ClipboardList,
      tone: "bg-primary-soft text-primary",
    },
    {
      view: "due_soon",
      labelKey: "kpi.dueSoon",
      value: counts.dueSoon,
      icon: Clock,
      tone: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
    },
    {
      view: "overdue",
      labelKey: "kpi.overdue",
      value: counts.overdue,
      icon: CircleAlert,
      tone: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
    },
    {
      view: "ready",
      labelKey: "kpi.ready",
      value: counts.readyToClaim,
      icon: CircleCheck,
      tone: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
    },
  ];

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <li key={item.view}>
            <Link
              href={`/admin/requests?view=${item.view}`}
              className="flex items-center justify-between gap-4 rounded-lg border bg-card p-5 shadow-sm transition-colors hover:bg-surface"
            >
              <div>
                <p className="text-sm text-muted-foreground">
                  {t(item.labelKey)}
                </p>
                <p className="mt-1 text-3xl font-bold">{item.value}</p>
              </div>
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-full",
                  item.tone
                )}
              >
                <Icon aria-hidden="true" className="size-5" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
