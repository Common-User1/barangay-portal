"use client";

import Link from "next/link";
import { AuthGuard } from "@/components/layout/auth-guard";
import { LogoutButton } from "@/components/auth/logout-button";
import { useAuth } from "@/hooks/use-auth";

function AdminHeader() {
  const { profile } = useAuth();

  return (
    <header className="border-b bg-card">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 p-4">
        <Link href="/admin" className="text-lg font-bold">
          Barangay Portal Admin
        </Link>
        <div className="flex items-center gap-3">
          <p className="text-sm text-muted-foreground">
            {profile?.fullName || profile?.email}
            {profile ? ` (${profile.role})` : ""}
          </p>
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard allowedRoles={["staff", "admin"]}>
      <div className="min-h-screen bg-surface">
        <AdminHeader />
        <main className="mx-auto max-w-6xl space-y-8 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </AuthGuard>
  );
}
