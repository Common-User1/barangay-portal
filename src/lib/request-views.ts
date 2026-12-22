import type { RequestStatus } from "@/constants/status";
import { getDueState } from "@/lib/due-state";
import type { AdminRequestSummary } from "@/types/admin";

// Mga espesyal na view ng listahan ng request. Ginagamit ito ng mga card sa Overview,
// ng filter ng listahan, at ng badge ng sidebar.
export const REQUEST_VIEWS = [
  "all",
  "needs_action",
  "due_soon",
  "overdue",
  "ready",
] as const;

export type RequestView = (typeof REQUEST_VIEWS)[number];

// Mga request na kailangan pang gawan ng aksyon ng staff
const NEEDS_ACTION: RequestStatus[] = ["submitted", "under_review", "approved"];

export function parseView(value: string | null): RequestView {
  return (REQUEST_VIEWS as readonly string[]).includes(value ?? "")
    ? (value as RequestView)
    : "all";
}

export function matchesView(
  request: AdminRequestSummary,
  view: RequestView,
  now: Date = new Date()
): boolean {
  switch (view) {
    case "all":
      return true;
    case "needs_action":
      return NEEDS_ACTION.includes(request.status);
    case "due_soon":
      return getDueState(request, now).state === "due_soon";
    case "overdue":
      return getDueState(request, now).state === "overdue";
    case "ready":
      return request.status === "ready_for_pickup";
  }
}

export type RequestCounts = {
  needsAction: number;
  dueSoon: number;
  overdue: number;
  readyToClaim: number;
};

export function computeCounts(
  requests: AdminRequestSummary[],
  now: Date = new Date()
): RequestCounts {
  const count = (view: RequestView) =>
    requests.filter((r) => matchesView(r, view, now)).length;

  return {
    needsAction: count("needs_action"),
    dueSoon: count("due_soon"),
    overdue: count("overdue"),
    readyToClaim: count("ready"),
  };
}

const RANK = {
  overdue: 0,
  due_soon: 1,
  on_track: 2,
  paused: 3,
  not_started: 3,
  none: 3,
} as const;

// Pinakamaapura ang una: lampas na, tapos malapit nang lumampas, tapos ayon sa takdang oras.
// Ang walang takdang oras ay ayon sa pinakamatagal nang naghihintay.
export function compareByUrgency(
  a: AdminRequestSummary,
  b: AdminRequestSummary,
  now: Date = new Date()
): number {
  const stateA = getDueState(a, now).state;
  const stateB = getDueState(b, now).state;

  if (RANK[stateA] !== RANK[stateB]) return RANK[stateA] - RANK[stateB];

  if (RANK[stateA] < 3 && a.dueAt && b.dueAt) {
    const byDue = a.dueAt.localeCompare(b.dueAt);
    if (byDue !== 0) return byDue;
  }

  return a.createdAt.localeCompare(b.createdAt);
}
