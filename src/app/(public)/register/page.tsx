import type { Metadata } from "next";
import {
  FormCard,
  PageContainer,
  PageHeader,
} from "@/components/layout/page-container";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Gumawa ng account",
};

export default function RegisterPage() {
  return (
    <PageContainer size="narrow">
      <PageHeader
        title="Gumawa ng account"
        description="Para masubaybayan mo ang mga request mo sa isang lugar."
      />
      <FormCard>
        <RegisterForm />
      </FormCard>
    </PageContainer>
  );
}
