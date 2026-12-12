import type { Metadata } from "next";
import {
  AppPage,
  PageHeader,
} from "@/components/layout/page-container";
import { MyRequests } from "@/components/requests/my-requests";

export const metadata: Metadata = {
  title: "My requests",
};

export default function DashboardPage() {
  return (
    <AppPage>
      <PageHeader titleKey="myreq.title" descriptionKey="myreq.subtitle" />
      <MyRequests />
    </AppPage>
  );
}
