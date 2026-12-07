import type { Metadata } from "next";
import {
  PageContainer,
  PageHeader,
} from "@/components/layout/page-container";
import { MyRequests } from "@/components/requests/my-requests";

export const metadata: Metadata = {
  title: "My requests",
};

export default function DashboardPage() {
  return (
    <PageContainer>
      <PageHeader titleKey="myreq.title" descriptionKey="myreq.subtitle" />
      <MyRequests />
    </PageContainer>
  );
}
