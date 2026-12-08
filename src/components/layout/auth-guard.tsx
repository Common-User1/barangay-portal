"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "@/hooks/use-auth";
import { useT } from "@/i18n/use-t";
import type { UserRole } from "@/services/auth.service";

type AuthGuardProps = {
  allowedRoles: UserRole[];
  children: React.ReactNode;
};

export function AuthGuard({ allowedRoles, children }: AuthGuardProps) {
  const router = useRouter();
  const { t } = useT();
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
      <div
        role="status"
        className="flex min-h-screen flex-col items-center justify-center gap-3 bg-surface p-6 text-muted-foreground"
      >
        <Spinner className="size-8 border-[3px]" />
        <p>{t("common.loading")}</p>
      </div>
    );
  }

  return <>{children}</>;
}
