"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { computeCounts, type RequestCounts } from "@/lib/request-views";
import { listRequests } from "@/services/admin-requests.service";

// Iisang tindahan ng mga bilang para sa buong app, para hindi magkaroon ng dobleng pagkuha
// (ang sidebar sa desktop at ang drawer sa phone ay parehong gumagamit nito).
let counts: RequestCounts | null = null;
let inFlight = false;
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

export async function refreshStaffCounts() {
  if (inFlight) return;
  inFlight = true;

  try {
    counts = computeCounts(await listRequests());
    listeners.forEach((listener) => listener());
  } catch {
    // Hindi kritikal: kung hindi makuha, mananatili ang dating bilang
  } finally {
    inFlight = false;
  }
}

// Mga bilang para sa badge ng sidebar. Nare-refresh sa bawat paglipat ng pahina at kada minuto.
export function useStaffCounts(enabled: boolean): RequestCounts | null {
  const value = useSyncExternalStore(
    subscribe,
    () => counts,
    () => null
  );
  const pathname = usePathname();

  useEffect(() => {
    if (!enabled) return;

    void refreshStaffCounts();
    const id = window.setInterval(() => void refreshStaffCounts(), 60_000);

    return () => window.clearInterval(id);
  }, [enabled, pathname]);

  return enabled ? value : null;
}
