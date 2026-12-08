import type { Metadata } from "next";
import {
  FormCard,
  PageContainer,
  PageHeader,
} from "@/components/layout/page-container";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create an account",
};

export default function RegisterPage() {
  return (
    <PageContainer size="narrow">
      <PageHeader
        titleKey="register.title"
        descriptionKey="register.subtitle"
      />
      <FormCard>
        <RegisterForm />
      </FormCard>
    </PageContainer>
  );
}
