import Link from "next/link";
import { RegisterForm } from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <main className="mx-auto max-w-md space-y-8 p-6">
      <header className="space-y-2">
        <Link href="/" className="text-sm text-primary hover:underline">
          Bumalik sa unang pahina
        </Link>
        <h1 className="text-2xl font-bold">Gumawa ng account</h1>
        <p className="text-muted-foreground">
          Para masubaybayan mo ang mga request mo sa isang lugar.
        </p>
      </header>
      <RegisterForm />
    </main>
  );
}