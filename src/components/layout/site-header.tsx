"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoutButton } from "@/components/auth/logout-button";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/requests/new", label: "Mag-request" },
  { href: "/track", label: "Subaybayan" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { profile, loading } = useAuth();
  const isStaff = profile?.role === "staff" || profile?.role === "admin";
  const links = isStaff
    ? [...NAV_LINKS, { href: "/admin", label: "Admin" }]
    : NAV_LINKS;

  return (
    <header className="sticky top-0 z-40 border-b bg-card shadow-sm">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Landmark aria-hidden="true" className="size-5" />
          </span>
          Barangay Portal
        </Link>

        <nav aria-label="Pangunahing menu">
          <ul className="flex flex-wrap items-center gap-1 sm:gap-2">
            {links.map((link) => {
              const active =
                pathname === link.href || pathname.startsWith(`${link.href}/`);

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
                    {link.label}
                  </Link>
                </li>
              );
            })}

            {!loading && !profile && (
              <>
                <li>
                  <Button asChild variant="outline">
                    <Link href="/login">Mag-login</Link>
                  </Button>
                </li>
                <li>
                  <Button asChild>
                    <Link href="/register">Gumawa ng account</Link>
                  </Button>
                </li>
              </>
            )}

            {!loading && profile && (
              <>
                <li className="hidden px-2 text-sm text-muted-foreground sm:block">
                  {profile.fullName || profile.email}
                </li>
                <li>
                  <LogoutButton />
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
