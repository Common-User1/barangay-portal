import type { RequestStatus } from "@/constants/status";
import { workingDaysUntil } from "@/lib/working-days";

// Kalagayan ng takdang oras ng isang request. Iisang kahulugan ito para sa badge, mga bilang,
// mga filter, at badge ng sidebar, kaya laging magkakatugma ang mga bilang at ang mga listahan.
export type DueState =
  | "overdue"
  | "due_soon"
  | "on_track"
  | "paused"
  | "not_started"
  | "none";

export type DueFields = {
  status: RequestStatus;
  dueAt: string | null;
  slaStartedAt: string | null;
  slaPausedAt: string | null;
};

// Wala nang bilang kapag tapos na o ibinasura ang request
const FINISHED: RequestStatus[] = ["ready_for_pickup", "released", "rejected"];

// "Malapit na": hanggang 1 working day na lang ang natitira
export const DUE_SOON_DAYS = 1;

export function getDueState(
  request: DueFields,
  now: Date = new Date()
): { state: DueState; daysLeft: number | null } {
  if (FINISHED.includes(request.status)) {
    return { state: "none", daysLeft: null };
  }
  if (request.slaPausedAt) {
    return { state: "paused", daysLeft: null };
  }
  if (!request.slaStartedAt || !request.dueAt) {
    return { state: "not_started", daysLeft: null };
  }

  const daysLeft = workingDaysUntil(request.dueAt, now);

  if (daysLeft < 0) return { state: "overdue", daysLeft };
  if (daysLeft <= DUE_SOON_DAYS) return { state: "due_soon", daysLeft };
  return { state: "on_track", daysLeft };
}
