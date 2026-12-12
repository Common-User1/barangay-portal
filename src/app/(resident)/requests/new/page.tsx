import type { Metadata } from "next";
import {
  FormCard,
  AppPage,
  PageHeader,
} from "@/components/layout/page-container";
import { RequestForm } from "@/components/requests/request-form";

export const metadata: Metadata = {
  title: "Request a document",
};

export default function NewRequestPage() {
  return (
    <AppPage width="narrow">
      <PageHeader titleKey="request.title" descriptionKey="request.subtitle" />
      <FormCard>
        <RequestForm />
      </FormCard>
    </AppPage>
  );
}
