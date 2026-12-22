import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { PageLoading } from "@/components/ui/page-loading";

export const metadata: Metadata = {
  title: "Admin: Requests",
};

// Naka-protekta ng login ang admin, kaya hindi ito susuriin para sa instant navigation
export const instant = false;

// Ang listahan ay bumabasa ng ?view=... kaya kailangan ng Suspense boundary
export default function AdminRequestsPage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <AdminDashboard />
    </Suspense>
  );
}
