import type { Metadata } from "next";
import {
  FormCard,
  PageContainer,
  PageHeader,
} from "@/components/layout/page-container";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Mag-login",
};

export default function LoginPage() {
  return (
    <PageContainer size="narrow">
      <PageHeader
        title="Mag-login"
        description="Ilagay ang email at password ng account mo."
      />
      <FormCard>
        <LoginForm />
      </FormCard>
    </PageContainer>
  );
}
