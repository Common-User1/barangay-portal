"use client";

import { AuthGuard } from "@/components/layout/auth-guard";
import { LogoutButton } from "@/components/auth/logout-button";
import { useAuth } from "@/hooks/use-auth";

function AdminWelcome() {
  const { profile } = useAuth();

  return (
    <main className="mx-auto max-w-3xl space-y-4 p-6">
      <h1 className="text-2xl font-bold">Admin area</h1>
      <p className="text-gray-600">
        Magandang araw, {profile?.fullName || profile?.email}. Ang iyong role
        ay <strong>{profile?.role}</strong>.
      </p>
      <LogoutButton />
    </main>
  );
}

export default function AdminPage() {
  return (
    <AuthGuard allowedRoles={["staff", "admin"]}>
      <AdminWelcome />
    </AuthGuard>
  );
}