import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md space-y-8 p-6">
      <header className="space-y-2">
        <Link href="/" className="text-sm text-primary hover:underline">
          Bumalik sa unang pahina
        </Link>
        <h1 className="text-2xl font-bold">Mag-login</h1>
        <p className="text-muted-foreground">
          Ilagay ang email at password ng account mo.
        </p>
      </header>
      <LoginForm />
    </main>
  );
}