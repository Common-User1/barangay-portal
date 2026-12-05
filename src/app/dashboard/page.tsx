import type { Metadata } from "next";
import {
  PageContainer,
  PageHeader,
} from "@/components/layout/page-container";
import { MyRequests } from "@/components/requests/my-requests";

export const metadata: Metadata = {
  title: "Aking mga request",
};

export default function DashboardPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Aking mga request"
        description="Lahat ng request na ginawa mo habang naka-login. Pindutin ang isang request para makita ang timeline nito."
      />
      <MyRequests />
    </PageContainer>
  );
}
