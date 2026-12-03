import { SiteHeader } from "@/components/layout/site-header";
import { RequestForm } from "@/components/requests/request-form";

export default function NewRequestPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-2xl space-y-8 p-6">
        <header>
          <h1 className="text-2xl font-bold">Mag-request ng dokumento</h1>
          <p className="text-muted-foreground">
            Sundan lang ang mga hakbang. Hindi mo na kailangang pumunta sa
            barangay hall para mag-request.
          </p>
        </header>
        <RequestForm />
      </main>
    </>
  );
}
