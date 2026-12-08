import { Suspense } from "react";
import type { Metadata } from "next";
import { ReviewPanel } from "@/components/admin/review-panel";
import { PageLoading } from "@/components/ui/page-loading";

export const metadata: Metadata = {
  title: "Admin: Review request",
};

// Naka-protekta ng login ang admin, kaya hindi ito susuriin para sa instant navigation
export const instant = false;

type PageProps = {
  params: Promise<{ id: string }>;
};

async function ReviewContent({ params }: PageProps) {
  const { id } = await params;
  return <ReviewPanel requestId={id} />;
}

export default function ReviewPage({ params }: PageProps) {
  return (
    <Suspense fallback={<PageLoading />}>
      <ReviewContent params={params} />
    </Suspense>
  );
}
