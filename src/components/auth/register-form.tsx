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
import { useT } from "@/i18n/use-t";
import { fieldAria } from "@/lib/form-aria";
import { signUp } from "@/services/auth.service";
import {
  registerSchema,
  type RegisterFormValues,
} from "@/lib/validations/auth";

export function RegisterForm() {
  const router = useRouter();
  const { t } = useT();
  // Susi ng salin o mensahe; isinasalin ng FieldError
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
        error instanceof Error ? error.message : "error.generic"
      );
    }
  }

  if (needsConfirmation) {
    return (
      <div
        role="status"
        className="space-y-3 rounded-lg border border-green-200 bg-green-50 p-6 dark:border-green-800 dark:bg-green-950"
      >
        <CircleCheck
          aria-hidden="true"
          className="size-8 text-green-700 dark:text-green-400"
        />
        <h2 className="text-xl font-semibold">
          {t("register.confirm.title")}
        </h2>
        <p className="text-foreground">{t("register.confirm.body")}</p>
        <Button asChild variant="outline">
          <Link href="/login">{t("register.confirm.go")}</Link>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <p className="text-sm text-muted-foreground">
        {t("register.required")}
      </p>

      <div className="space-y-2">
        <Label htmlFor="fullName">
          {t("field.fullName")}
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
          {t("field.email")}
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
          {t("field.password")}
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
          {t("register.passwordHint")}
        </p>
        <FieldError id="password-error" message={errors.password?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">
          {t("field.confirmPassword")}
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
        {isSubmitting ? t("register.submitting") : t("register.submit")}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {t("register.haveAccount")}{" "}
        <Link href="/login" className="text-primary hover:underline">
          {t("nav.login")}
        </Link>
      </p>
    </form>
  );
}
