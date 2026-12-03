"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import type { UserRole } from "@/services/auth.service";

type AuthGuardProps = {
  allowedRoles: UserRole[];
  children: React.ReactNode;
};

export function AuthGuard({ allowedRoles, children }: AuthGuardProps) {
  const router = useRouter();
  const { profile, loading } = useAuth();
  const allowed = !!profile && allowedRoles.includes(profile.role);

  useEffect(() => {
    if (loading) return;
    if (!profile) {
      router.replace("/login");
    } else if (!allowed) {
      router.replace("/");
    }
  }, [loading, profile, allowed, router]);

  if (loading || !allowed) {
    return (
      <p role="status" className="p-6 text-muted-foreground">
        Sandali lang...
      </p>
    );
  }

  return <>{children}</>;
}