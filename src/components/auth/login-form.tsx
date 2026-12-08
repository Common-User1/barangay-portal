"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/ui/field-error";
import { useT } from "@/i18n/use-t";
import { fieldAria } from "@/lib/form-aria";
import { getCurrentProfile, signIn } from "@/services/auth.service";
import { loginSchema, type LoginFormValues } from "@/lib/validations/auth";

export function LoginForm() {
  const { t } = useT();
  // Susi ng salin o mensahe; isinasalin ng FieldError
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: LoginFormValues) {
    setSubmitError("");

    try {
      await signIn(values);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "error.generic"
      );
      return;
    }

    // Residente: sa kanyang mga request. Staff at admin: sa admin area.
    // Kung hindi makuha ang profile, sa unang pahina.
    let destination = "/";
    try {
      const profile = await getCurrentProfile();
      if (profile) {
        destination = profile.role === "resident" ? "/dashboard" : "/admin";
      }
    } catch (error) {
      console.error("Profile error:", error);
    }

    // Buong pag-load ng pahina para siguradong nababasa ang bagong session
    window.location.assign(destination);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="space-y-2">
        <Label htmlFor="email">{t("field.email")}</Label>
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
        <Label htmlFor="password">{t("field.password")}</Label>
        <Input
          id="password"
          type="password"
          className="h-12 text-base"
          autoComplete="current-password"
          {...fieldAria("password", !!errors.password)}
          {...register("password")}
        />
        <FieldError id="password-error" message={errors.password?.message} />
      </div>

      <FieldError message={submitError} />

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? t("login.submitting") : t("login.submit")}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {t("login.noAccount")}{" "}
        <Link href="/register" className="text-primary hover:underline">
          {t("nav.register")}
        </Link>
      </p>
    </form>
  );
}
