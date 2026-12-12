"use client";

import { AuthGuard } from "@/components/layout/auth-guard";
import { AppShell } from "@/components/shell/app-shell";

// Ang admin area ay gumagamit na ng iisang app shell (header at sidebar) para sa staff at admin
export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard allowedRoles={["staff", "admin"]}>
      <AppShell width="wide">{children}</AppShell>
    </AuthGuard>
  );
}
