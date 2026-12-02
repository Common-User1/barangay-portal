import Link from "next/link";
import { TrackForm } from "@/components/requests/track-form";

export default function TrackPage() {
  return (
    <main className="mx-auto max-w-2xl space-y-8 p-6">
      <header className="space-y-2">
        <Link href="/" className="text-sm text-blue-700 hover:underline">
          Bumalik sa unang pahina
        </Link>
        <h1 className="text-2xl font-bold">Subaybayan ang request</h1>
        <p className="text-gray-600">
          Ilagay ang reference number na nakuha mo pagkatapos mag-request para
          makita ang status.
        </p>
      </header>
      <TrackForm />
    </main>
  );
}