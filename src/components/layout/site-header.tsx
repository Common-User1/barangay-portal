"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LogoutButton } from "@/components/auth/logout-button";
import { useAuth } from "@/hooks/use-auth";

const NAV_LINKS = [
  { href: "/requests/new", label: "Mag-request" },
  { href: "/track", label: "Subaybayan" },
];

export function SiteHeader() {
  const { profile, loading } = useAuth();
  const isStaff = profile?.role === "staff" || profile?.role === "admin";

  return (
    <header className="border-b bg-card">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 p-4">
        <Link href="/" className="text-lg font-bold">
          Barangay Portal
        </Link>

        <nav aria-label="Pangunahing menu">
          <ul className="flex flex-wrap items-center gap-2 sm:gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-md px-2 py-2 text-base text-foreground hover:bg-muted hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}

            {isStaff && (
              <li>
                <Link
                  href="/admin"
                  className="rounded-md px-2 py-2 text-base text-foreground hover:bg-muted hover:text-foreground"
                >
                  Admin
                </Link>
              </li>
            )}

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
                <li className="text-sm text-muted-foreground">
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
