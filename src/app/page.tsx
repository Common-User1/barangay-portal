import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/layout/site-header";
import { DOCUMENT_TYPES } from "@/constants/document-types";

const HOW_IT_WORKS = [
  {
    title: "Pumili ng dokumento",
    description: "Piliin kung anong sertipiko o clearance ang kailangan mo.",
  },
  {
    title: "Punan ang detalye",
    description: "Ilagay ang pangalan, address, at layunin sa maikling form.",
  },
  {
    title: "Hintayin ang update",
    description:
      "Subaybayan ang status ng request mo hanggang handa na itong kunin.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main id="main-content" className="flex-1">
        <section className="border-b bg-primary-soft">
          <div className="mx-auto max-w-5xl space-y-6 px-4 py-14 text-center sm:px-6 sm:py-20">
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Mga serbisyo ng barangay, online na.
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Mag-request ng clearance at mga sertipiko nang hindi na pumipila
              sa barangay hall. Madali, mabilis, at masusubaybayan mo ang
              status.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 px-8 text-base">
                <Link href="/requests/new">Mag-request ng dokumento</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 px-8 text-base"
              >
                <Link href="/track">Subaybayan ang request</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="bg-card px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-5xl space-y-8">
            <h2 className="text-center text-2xl font-semibold">
              Paano ito gumagana
            </h2>
            <ol className="grid gap-6 sm:grid-cols-3">
              {HOW_IT_WORKS.map((item, index) => (
                <li
                  key={item.title}
                  className="space-y-2 rounded-lg border bg-surface p-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-surface px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-5xl space-y-8">
            <h2 className="text-center text-2xl font-semibold">
              Mga available na dokumento
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {DOCUMENT_TYPES.map((doc) => (
                <li
                  key={doc.id}
                  className="space-y-1 rounded-lg border bg-card p-5 shadow-sm"
                >
                  <h3 className="text-lg font-semibold">{doc.name}</h3>
                  <p className="text-muted-foreground">{doc.description}</p>
                  <p className="text-sm font-medium">
                    Bayad: {doc.fee === 0 ? "Libre" : `₱${doc.fee}`}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t bg-card p-6 text-center text-sm text-muted-foreground">
        © 2026 Barangay Services Portal. Proyekto para sa portfolio.
      </footer>
    </div>
  );
}
