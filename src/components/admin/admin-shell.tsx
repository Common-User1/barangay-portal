"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Landmark } from "lucide-react";
import { AuthGuard } from "@/components/layout/auth-guard";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LogoutButton } from "@/components/auth/logout-button";
import { useAuth } from "@/hooks/use-auth";
import type { MessageKey } from "@/i18n/messages";
import { useT } from "@/i18n/use-t";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/services/auth.service";

const ROLE_KEYS: Record<UserRole, MessageKey> = {
  resident: "role.resident",
  staff: "role.staff",
  admin: "role.admin",
};

const ADMIN_LINKS: { href: string; labelKey: MessageKey }[] = [
  { href: "/admin", labelKey: "admin.nav.requests" },
  { href: "/admin/announcements", labelKey: "admin.nav.announcements" },
];

function AdminHeader() {
  const { t } = useT();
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
            {t("brand.name")}{" "}
            <span className="hidden font-normal text-muted-foreground sm:inline">
              {t("admin.nav.label")}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {profile && (
            <div className="hidden items-center gap-2 sm:flex">
              <span
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-full bg-primary-soft text-sm font-semibold text-primary"
              >
                {initial}
              </span>
              <div className="hidden leading-tight sm:block">
                <p className="text-sm font-medium">{name}</p>
                <p className="text-xs text-muted-foreground">
                  {t(ROLE_KEYS[profile.role])}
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

function AdminNav() {
  const { t } = useT();
  const pathname = usePathname();

  // Ang "Requests" ay kasama rin ang pahina ng pagsusuri ng bawat request
  const isActive = (href: string) =>
    href === "/admin"
      ? pathname === "/admin" || pathname.startsWith("/admin/requests")
      : pathname.startsWith(href);

  return (
    <nav aria-label={t("admin.nav.label")} className="border-b bg-card">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <ul className="flex gap-1">
          {ADMIN_LINKS.map((link) => {
            const active = isActive(link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center border-b-2 px-3 text-base transition-colors",
                    active
                      ? "border-primary font-medium text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  )}
                >
                  {t(link.labelKey)}
                </Link>
              </li>
            );
          })}
        </ul>
        <LanguageToggle />
      </div>
    </nav>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard allowedRoles={["staff", "admin"]}>
      <div className="min-h-screen bg-surface">
        <AdminHeader />
        <AdminNav />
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
