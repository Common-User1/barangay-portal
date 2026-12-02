import Link from "next/link";
import { Button } from "@/components/ui/button";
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
    description: "Subaybayan ang status ng request mo hanggang handa na itong kunin.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
          <span className="text-lg font-bold">Barangay Portal</span>
          <Button asChild variant="outline">
            <Link href="/requests/new">Mag-request</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl space-y-6 px-4 py-16 text-center">
          <h1 className="text-3xl font-bold sm:text-5xl">
            Mga serbisyo ng barangay, online na.
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Mag-request ng clearance at mga sertipiko nang hindi na pumipila
            sa barangay hall. Madali, mabilis, at masusubaybayan mo ang status.
          </p>
          <Button asChild size="lg" className="h-12 px-8 text-base">
            <Link href="/requests/new">Mag-request ng dokumento</Link>
          </Button>
        </section>

        <section className="bg-gray-50 px-4 py-14">
          <div className="mx-auto max-w-5xl space-y-8">
            <h2 className="text-center text-2xl font-semibold">Paano ito gumagana</h2>
            <ol className="grid gap-6 sm:grid-cols-3">
              {HOW_IT_WORKS.map((item, index) => (
                <li key={item.title} className="space-y-2 rounded-lg border bg-white p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-4 py-14">
          <div className="mx-auto max-w-5xl space-y-8">
            <h2 className="text-center text-2xl font-semibold">Mga available na dokumento</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {DOCUMENT_TYPES.map((doc) => (
                <li key={doc.id} className="space-y-1 rounded-lg border p-5">
                  <h3 className="text-lg font-semibold">{doc.name}</h3>
                  <p className="text-gray-600">{doc.description}</p>
                  <p className="text-sm font-medium">
                    Bayad: {doc.fee === 0 ? "Libre" : `₱${doc.fee}`}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t p-6 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Barangay Services Portal. Proyekto para sa portfolio.
      </footer>
    </div>
  );
}