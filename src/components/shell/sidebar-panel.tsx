"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Brand } from "@/components/shell/app-header";
import { getNavSections } from "@/components/shell/nav-config";
import { useAuth } from "@/hooks/use-auth";
import { useStaffCounts } from "@/hooks/use-staff-counts";
import { useT } from "@/i18n/use-t";
import { cn } from "@/lib/utils";

type SidebarPanelProps = {
  // Sa drawer lang: ipinapakita ang brand at ang button na pang-sara
  showBrand?: boolean;
  onClose?: () => void;
};

export function SidebarPanel({ showBrand = false, onClose }: SidebarPanelProps) {
  const { t } = useT();
  const pathname = usePathname();
  const { profile, loading } = useAuth();
  const sections = getNavSections(profile);
  const isStaff = profile?.role === "staff" || profile?.role === "admin";
  const counts = useStaffCounts(isStaff);

  return (
    <div className="flex h-full flex-col">
      {showBrand && (
        <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b px-4">
          <Brand />
          <Button
            type="button"
            variant="outline"
            className="size-9 px-0 [@media(pointer:coarse)]:w-11"
            aria-label={t("nav.closeMenu")}
            onClick={onClose}
          >
            <X aria-hidden="true" className="size-4" />
          </Button>
        </div>
      )}

      <nav
        aria-label={t("nav.main")}
        className="flex-1 space-y-6 overflow-y-auto p-3"
      >
        {loading ? (
          <div role="status" className="space-y-2">
            <span className="sr-only">{t("common.loading")}</span>
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} className="h-11 w-full" />
            ))}
          </div>
        ) : (
          sections.map((section, index) => (
            <div key={index} className="space-y-2">
              {section.labelKey && (
                <p className="px-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {t(section.labelKey)}
                </p>
              )}
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const active = item.isActive(pathname);
                  const Icon = item.icon;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={onClose}
                        className={cn(
                          "flex min-h-11 items-center gap-3 rounded-md px-3 text-base transition-colors",
                          active
                            ? "bg-primary-soft font-medium text-primary shadow-[inset_3px_0_0_0_var(--primary)]"
                            : "text-foreground hover:bg-muted"
                        )}
                      >
                        <Icon aria-hidden="true" className="size-5 shrink-0" />
                        {t(item.labelKey)}
                        {item.badge === "needsAction" &&
                          counts &&
                          counts.needsAction > 0 && (
                            <span
                              className={cn(
                                "ml-auto inline-flex min-w-6 items-center justify-center rounded-full px-2 text-xs font-semibold",
                                counts.overdue > 0
                                  ? "bg-destructive text-background"
                                  : "bg-primary text-primary-foreground"
                              )}
                            >
                              <span aria-hidden="true">{counts.needsAction}</span>
                              <span className="sr-only">
                                {t("shell.badge", { n: counts.needsAction })}
                              </span>
                            </span>
                          )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))
        )}
      </nav>

      <div className="shrink-0 space-y-2 border-t p-3">
        {!loading && !profile ? (
          <>
            <Button asChild variant="outline" className="w-full">
              <Link href="/login" onClick={onClose}>
                {t("nav.login")}
              </Link>
            </Button>
            <Button asChild className="w-full">
              <Link href="/register" onClick={onClose}>
                {t("nav.register")}
              </Link>
            </Button>
          </>
        ) : (
          <Link
            href="/"
            onClick={onClose}
            className="flex min-h-11 items-center rounded-md px-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {t("shell.viewSite")}
          </Link>
        )}
      </div>
    </div>
  );
}
