"use client";

import Link from "next/link";
import { Landmark } from "lucide-react";
import { AuthGuard } from "@/components/layout/auth-guard";
import { LogoutButton } from "@/components/auth/logout-button";
import { useAuth } from "@/hooks/use-auth";
import type { UserRole } from "@/services/auth.service";

const ROLE_LABEL: Record<UserRole, string> = {
  resident: "Residente",
  staff: "Staff",
  admin: "Admin",
};

function AdminHeader() {
  const { profile } = useAuth();
  const name = profile?.fullName || profile?.email || "";
  const initial = name.trim().charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-40 border-b bg-card shadow-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/admin" className="flex items-center gap-2 text-lg font-bold">
          <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Landmark aria-hidden="true" className="size-5" />
          </span>
          <span>
            Barangay Portal{" "}
            <span className="font-normal text-muted-foreground">Admin</span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          {profile && (
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-full bg-primary-soft text-sm font-semibold text-primary"
              >
                {initial}
              </span>
              <div className="hidden leading-tight sm:block">
                <p className="text-sm font-medium">{name}</p>
                <p className="text-xs text-muted-foreground">
                  {ROLE_LABEL[profile.role]}
                </p>
              </div>
            </div>
          )}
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
        <main
          id="main-content"
          className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-6 sm:py-8"
        >
          {children}
        </main>
      </div>
    </AuthGuard>
  );
}
