"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CircleCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/ui/field-error";
import { RequiredMark } from "@/components/ui/required-mark";
import { fieldAria } from "@/lib/form-aria";
import { signUp } from "@/services/auth.service";
import {
  registerSchema,
  type RegisterFormValues,
} from "@/lib/validations/auth";

export function RegisterForm() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState("");
  const [needsConfirmation, setNeedsConfirmation] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: RegisterFormValues) {
    setSubmitError("");
    try {
      const { needsEmailConfirmation } = await signUp({
        email: values.email,
        password: values.password,
        fullName: values.fullName,
      });

      if (needsEmailConfirmation) {
        setNeedsConfirmation(true);
      } else {
        router.push("/");
      }
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "May nangyaring problema."
      );
    }
  }

  if (needsConfirmation) {
    return (
      <div
        role="status"
        className="space-y-3 rounded-lg border border-green-200 bg-green-50 p-6"
      >
        <CircleCheck aria-hidden="true" className="size-8 text-green-700" />
        <h2 className="text-xl font-semibold">Tingnan ang email mo</h2>
        <p className="text-foreground">
          Nagpadala kami ng link para i-confirm ang account mo. Pagkatapos
          mag-confirm, pwede ka nang mag-login.
        </p>
        <Button asChild variant="outline">
          <Link href="/login">Pumunta sa login</Link>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <p className="text-sm text-muted-foreground">
        Ang may * ay kailangang sagutan.
      </p>

      <div className="space-y-2">
        <Label htmlFor="fullName">
          Buong pangalan
          <RequiredMark />
        </Label>
        <Input
          id="fullName"
          className="h-12 text-base"
          placeholder="Juan Dela Cruz"
          autoComplete="name"
          {...fieldAria("fullName", !!errors.fullName)}
          {...register("fullName")}
        />
        <FieldError id="fullName-error" message={errors.fullName?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">
          Email
          <RequiredMark />
        </Label>
        <Input
          id="email"
          type="email"
          className="h-12 text-base"
          placeholder="juan@email.com"
          autoComplete="email"
          {...fieldAria("email", !!errors.email)}
          {...register("email")}
        />
        <FieldError id="email-error" message={errors.email?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">
          Password
          <RequiredMark />
        </Label>
        <Input
          id="password"
          type="password"
          className="h-12 text-base"
          autoComplete="new-password"
          {...fieldAria("password", !!errors.password, true)}
          {...register("password")}
        />
        <p id="password-hint" className="text-sm text-muted-foreground">
          Hindi bababa sa 8 karakter.
        </p>
        <FieldError id="password-error" message={errors.password?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">
          Ulitin ang password
          <RequiredMark />
        </Label>
        <Input
          id="confirmPassword"
          type="password"
          className="h-12 text-base"
          autoComplete="new-password"
          {...fieldAria("confirmPassword", !!errors.confirmPassword)}
          {...register("confirmPassword")}
        />
        <FieldError
          id="confirmPassword-error"
          message={errors.confirmPassword?.message}
        />
      </div>

      <FieldError message={submitError} />

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Gumagawa ng account..." : "Gumawa ng account"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        May account ka na?{" "}
        <Link href="/login" className="text-primary hover:underline">
          Mag-login
        </Link>
      </p>
    </form>
  );
}
