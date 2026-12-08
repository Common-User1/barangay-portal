import type { Metadata } from "next";
import { AnnouncementsManager } from "@/components/admin/announcements-manager";

export const metadata: Metadata = {
  title: "Admin: Announcements",
};

// Naka-protekta ng login ang admin, kaya hindi ito susuriin para sa instant navigation
export const instant = false;

export default function AdminAnnouncementsPage() {
  return <AnnouncementsManager />;
}
