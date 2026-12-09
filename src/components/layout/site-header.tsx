"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Landmark, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoutButton } from "@/components/auth/logout-button";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useAuth } from "@/hooks/use-auth";
import type { MessageKey } from "@/i18n/messages";
import { useT } from "@/i18n/use-t";
import { cn } from "@/lib/utils";

type NavLink = { href: string; labelKey: MessageKey };

const NAV_LINKS: NavLink[] = [
  { href: "/requests/new", labelKey: "nav.request" },
  { href: "/track", labelKey: "nav.track" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { profile, loading } = useAuth();
  const { t } = useT();

  // Nakatali ang bukas na menu sa pathname, kaya kusa itong nagsasara kapag lumipat ng pahina
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  const isStaff = profile?.role === "staff" || profile?.role === "admin";
  const links: NavLink[] = [
    ...NAV_LINKS,
    ...(profile
      ? [{ href: "/dashboard", labelKey: "nav.myRequests" } as NavLink]
      : []),
    ...(isStaff ? [{ href: "/admin", labelKey: "nav.admin" } as NavLink] : []),
  ];
  const name = profile?.fullName || profile?.email || "";

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  function closeMenu() {
    setOpenPath(null);
  }

  return (
    <header
      className="sticky top-0 z-40 border-b bg-card shadow-sm"
      onKeyDown={(e) => {
        if (e.key === "Escape") closeMenu();
      }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Landmark aria-hidden="true" className="size-5" />
          </span>
          {t("brand.name")}
        </Link>

        {/* Menu para sa malalaking screen */}
        <nav aria-label={t("nav.main")} className="hidden lg:block">
          <ul className="flex items-center gap-2">
            {links.map((link) => {
              const active = isActive(link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-md px-3 py-2 text-base transition-colors",
                      active
                        ? "bg-primary-soft font-medium text-primary"
                        : "text-foreground hover:bg-muted"
                    )}
                  >
                    {t(link.labelKey)}
                  </Link>
                </li>
              );
            })}

            <li className="flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle />
            </li>

            {!loading && !profile && (
              <>
                <li>
                  <Button asChild variant="outline">
                    <Link href="/login">{t("nav.login")}</Link>
                  </Button>
                </li>
                <li>
                  <Button asChild>
                    <Link href="/register">{t("nav.register")}</Link>
                  </Button>
                </li>
              </>
            )}

            {!loading && profile && (
              <>
                <li className="hidden px-2 text-sm text-muted-foreground xl:block">
                  {name}
                </li>
                <li>
                  <LogoutButton />
                </li>
              </>
            )}
          </ul>
        </nav>

        {/* Button ng menu para sa phone at tablet */}
        <Button
          type="button"
          variant="outline"
          className="size-11 px-0 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          {open ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </Button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label={t("nav.main")}
          className="border-t bg-card lg:hidden"
        >
          <ul className="mx-auto max-w-5xl space-y-1 px-4 py-3 sm:px-6">
            {links.map((link) => {
              const active = isActive(link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={closeMenu}
                    className={cn(
                      "flex min-h-11 items-center rounded-md px-3 text-base transition-colors",
                      active
                        ? "bg-primary-soft font-medium text-primary"
                        : "text-foreground hover:bg-muted"
                    )}
                  >
                    {t(link.labelKey)}
                  </Link>
                </li>
              );
            })}

            <li className="flex items-center gap-3 px-3 pt-2">
              <LanguageToggle />
              <ThemeToggle />
            </li>

            {!loading && !profile && (
              <li className="grid gap-2 pt-2">
                <Button asChild variant="outline" className="w-full">
                  <Link href="/login" onClick={closeMenu}>
                    {t("nav.login")}
                  </Link>
                </Button>
                <Button asChild className="w-full">
                  <Link href="/register" onClick={closeMenu}>
                    {t("nav.register")}
                  </Link>
                </Button>
              </li>
            )}

            {!loading && profile && (
              <li className="flex items-center justify-between gap-3 px-3 pt-2">
                <span className="truncate text-sm text-muted-foreground">
                  {name}
                </span>
                <LogoutButton />
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
