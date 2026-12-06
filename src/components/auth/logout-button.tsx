"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n/use-t";
import { signOut } from "@/services/auth.service";

export function LogoutButton() {
  const router = useRouter();
  const { t } = useT();

  async function handleLogout() {
    await signOut();
    router.push("/login");
  }

  return (
    <Button type="button" variant="outline" onClick={handleLogout}>
      {t("nav.logout")}
    </Button>
  );
}
