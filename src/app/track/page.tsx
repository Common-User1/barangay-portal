import { SiteHeader } from "@/components/layout/site-header";
import { TrackForm } from "@/components/requests/track-form";

export default function TrackPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-2xl space-y-8 p-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-bold">Subaybayan ang request</h1>
          <p className="text-muted-foreground">
            Ilagay ang reference number na nakuha mo pagkatapos mag-request para
            makita ang status.
          </p>
        </header>
        <TrackForm />
      </main>
    </>
  );
}
