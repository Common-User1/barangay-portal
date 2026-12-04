import type { Metadata } from "next";
import {
  FormCard,
  PageContainer,
  PageHeader,
} from "@/components/layout/page-container";
import { RequestForm } from "@/components/requests/request-form";

export const metadata: Metadata = {
  title: "Mag-request ng dokumento",
};

export default function NewRequestPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Mag-request ng dokumento"
        description="Sundan lang ang mga hakbang. Hindi mo na kailangang pumunta sa barangay hall para mag-request."
      />
      <FormCard>
        <RequestForm />
      </FormCard>
    </PageContainer>
  );
}
