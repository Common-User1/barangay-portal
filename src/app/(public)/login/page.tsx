import type { Metadata } from "next";
import {
  FormCard,
  PageContainer,
  PageHeader,
} from "@/components/layout/page-container";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Log in",
};

export default function LoginPage() {
  return (
    <PageContainer size="narrow">
      <PageHeader titleKey="login.title" descriptionKey="login.subtitle" />
      <FormCard>
        <LoginForm />
      </FormCard>
    </PageContainer>
  );
}
