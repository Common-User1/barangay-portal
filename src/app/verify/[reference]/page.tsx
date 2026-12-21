import { Suspense } from "react";
import type { Metadata } from "next";
import {
  PageContainer,
  PageHeader,
} from "@/components/layout/page-container";
import { VerifyResult } from "@/components/certificate/verify-result";
import { PageLoading } from "@/components/ui/page-loading";

export const metadata: Metadata = {
  title: "Verify a certificate",
};

export const instant = false;

type PageProps = {
  params: Promise<{ reference: string }>;
};

async function VerifyContent({ params }: PageProps) {
  const { reference } = await params;
  return <VerifyResult reference={decodeURIComponent(reference)} />;
}

export default function VerifyPage({ params }: PageProps) {
  return (
    <PageContainer>
      <PageHeader titleKey="verify.title" descriptionKey="verify.subtitle" />
      <Suspense fallback={<PageLoading />}>
        <VerifyContent params={params} />
      </Suspense>
    </PageContainer>
  );
}
