"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { signOut } from "@/services/auth.service";

export function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await signOut();
    router.push("/login");
  }

  return (
    <Button type="button" variant="outline" onClick={handleLogout}>
      Mag-logout
    </Button>
  );
}