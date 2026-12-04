import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { PageContainer } from "@/components/layout/page-container";

export default function NotFound() {
  return (
    <PageContainer>
      <EmptyState
        icon={Search}
        title="Hindi mahanap ang pahina"
        description="Maaaring mali ang link o inilipat na ang pahinang hinahanap mo. Bumalik sa unang pahina o mag-request ng dokumento."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/">Bumalik sa unang pahina</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/requests/new">Mag-request ng dokumento</Link>
            </Button>
          </div>
        }
      />
    </PageContainer>
  );
}
