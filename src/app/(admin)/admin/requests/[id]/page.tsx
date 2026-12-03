import { Suspense } from "react";
import { ReviewPanel } from "@/components/admin/review-panel";

type PageProps = {
  params: Promise<{ id: string }>;
};

async function ReviewContent({ params }: PageProps) {
  const { id } = await params;
  return <ReviewPanel requestId={id} />;
}

export default function ReviewPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <p role="status" className="text-muted-foreground">
          Sandali lang...
        </p>
      }
    >
      <ReviewContent params={params} />
    </Suspense>
  );
}
