"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { MessageKey } from "@/i18n/messages";
import { useT } from "@/i18n/use-t";
import { signOut, type Profile, type UserRole } from "@/services/auth.service";

const ROLE_KEYS: Record<UserRole, MessageKey> = {
  resident: "role.resident",
  staff: "role.staff",
  admin: "role.admin",
};

export function UserMenu({ profile }: { profile: Profile }) {
  const router = useRouter();
  const { t } = useT();

  const name = profile.fullName || profile.email;
  const initial = name.trim().charAt(0).toUpperCase();
  const isStaff = profile.role === "staff" || profile.role === "admin";

  async function handleLogout() {
    await signOut();
    router.push("/login");
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="outline"
          aria-label={t("shell.userMenu")}
          className="size-9 rounded-full px-0 font-semibold text-primary [@media(pointer:coarse)]:w-11"
        >
          {initial}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="space-y-0.5">
          <p className="truncate font-medium">{name}</p>
          <p className="text-xs font-normal text-muted-foreground">
            {t(ROLE_KEYS[profile.role])}
          </p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={isStaff ? "/admin" : "/dashboard"}>
            {isStaff ? t("nav.admin") : t("nav.myRequests")}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={handleLogout}>
          <LogOut aria-hidden="true" className="size-4" />
          {t("nav.logout")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
