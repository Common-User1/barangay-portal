import type { Metadata } from "next";
import {
  PageContainer,
  PageHeader,
} from "@/components/layout/page-container";
import { PrivacyContent } from "@/components/privacy/privacy-content";

export const metadata: Metadata = {
  title: "Privacy notice",
};

export default function PrivacyPage() {
  return (
    <PageContainer>
      <PageHeader titleKey="privacy.title" descriptionKey="privacy.subtitle" />
      <PrivacyContent />
    </PageContainer>
  );
}
