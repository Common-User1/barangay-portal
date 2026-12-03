import { REQUEST_STATUS } from "@/constants/status";
import type { AdminRequestSummary } from "@/types/admin";

type StatsCardsProps = {
  requests: AdminRequestSummary[];
};

export function StatsCards({ requests }: StatsCardsProps) {
  const count = (...statuses: string[]) =>
    requests.filter((r) => statuses.includes(r.status)).length;

  const stats = [
    { label: "Kabuuang request", value: requests.length },
    {
      label: "Naghihintay",
      value: count(REQUEST_STATUS.SUBMITTED, REQUEST_STATUS.UNDER_REVIEW),
    },
    {
      label: "Aprubado",
      value: count(REQUEST_STATUS.APPROVED, REQUEST_STATUS.READY_FOR_PICKUP),
    },
    { label: "Hindi naaprubahan", value: count(REQUEST_STATUS.REJECTED) },
  ];

  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-lg border bg-card p-5">
          <dt className="text-sm text-muted-foreground">{stat.label}</dt>
          <dd className="mt-1 text-3xl font-bold">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
