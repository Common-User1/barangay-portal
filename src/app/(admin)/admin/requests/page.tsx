import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const metadata: Metadata = {
  title: "Admin: Requests",
};

// Naka-protekta ng login ang admin, kaya hindi ito susuriin para sa instant navigation
export const instant = false;

export default function AdminRequestsPage() {
  return <AdminDashboard />;
}
