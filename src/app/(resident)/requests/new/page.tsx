import type { Metadata } from "next";
import {
  FormCard,
  PageContainer,
  PageHeader,
} from "@/components/layout/page-container";
import { RequestForm } from "@/components/requests/request-form";

export const metadata: Metadata = {
  title: "Request a document",
};

export default function NewRequestPage() {
  return (
    <PageContainer>
      <PageHeader titleKey="request.title" descriptionKey="request.subtitle" />
      <FormCard>
        <RequestForm />
      </FormCard>
    </PageContainer>
  );
}
