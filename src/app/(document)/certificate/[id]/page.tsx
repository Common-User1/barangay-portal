import { Suspense } from "react";
import type { Metadata } from "next";
import { CertificateView } from "@/components/certificate/certificate-view";
import { PageLoading } from "@/components/ui/page-loading";

export const metadata: Metadata = {
  title: "Certificate",
};

// Naka-protekta ng login ang pahinang ito
export const instant = false;

type PageProps = {
  params: Promise<{ id: string }>;
};

async function CertificateContent({ params }: PageProps) {
  const { id } = await params;
  return <CertificateView requestId={id} />;
}

export default function CertificatePage({ params }: PageProps) {
  return (
    <Suspense fallback={<PageLoading />}>
      <CertificateContent params={params} />
    </Suspense>
  );
}
