"use client";

import Link from "next/link";
import { Landmark, Menu, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { UserMenu } from "@/components/shell/user-menu";
import { useAuth } from "@/hooks/use-auth";
import { useT } from "@/i18n/use-t";
import { cn } from "@/lib/utils";

export function Brand({ textClassName }: { textClassName?: string }) {
  const { t } = useT();

  return (
    <Link href="/" className="flex items-center gap-2 text-lg font-bold">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Landmark aria-hidden="true" className="size-5" />
      </span>
      {/* Sa napakaliit na screen, icon lang ang nakikita pero may pangalan pa rin para sa screen reader */}
      <span className={cn(textClassName)}>{t("brand.name")}</span>
    </Link>
  );
}

type AppHeaderProps = {
  // "public": walang sidebar. "shell": may menu button para sa drawer sa phone at tablet.
  variant: "public" | "shell";
  menuOpen?: boolean;
  onMenuClick?: () => void;
};

export function AppHeader({ variant, menuOpen, onMenuClick }: AppHeaderProps) {
  const { t } = useT();
  const { profile, loading } = useAuth();
  const isShell = variant === "shell";

  return (
    <header className="sticky top-0 z-40 border-b bg-card shadow-sm">
      <div className="flex h-14 items-center justify-between gap-2 px-4 sm:h-16 sm:gap-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2">
          {isShell && (
            <Button
              type="button"
              variant="outline"
              className="size-11 shrink-0 px-0 lg:hidden"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
              onClick={onMenuClick}
            >
              {menuOpen ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </Button>
          )}
          <Brand
            textClassName={
              isShell
                ? "sr-only sm:not-sr-only"
                : "sr-only min-[420px]:not-sr-only"
            }
          />
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />

          {!loading && profile && <UserMenu profile={profile} />}

          {!loading && !profile && (
            <>
              {/* Sa phone: icon lang. Mula sa tablet: mga button na may teksto. */}
              <Button
                asChild
                variant="outline"
                className="size-9 px-0 sm:hidden [@media(pointer:coarse)]:w-11"
              >
                <Link href="/login" aria-label={t("nav.login")}>
                  <User aria-hidden="true" className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="hidden sm:inline-flex">
                <Link href="/login">{t("nav.login")}</Link>
              </Button>
              <Button asChild className="hidden md:inline-flex">
                <Link href="/register">{t("nav.register")}</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
