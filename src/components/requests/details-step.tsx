"use client";

import type { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FieldError } from "@/components/ui/field-error";
import { RequiredMark } from "@/components/ui/required-mark";
import { useT } from "@/i18n/use-t";
import { fieldAria } from "@/lib/form-aria";
import type { RequestFormValues } from "@/lib/validations/request";

type Props = {
  form: UseFormReturn<RequestFormValues>;
};

export function DetailsStep({ form }: Props) {
  const { t } = useT();
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold">
          {t("request.details.heading")}
        </h2>
        <p className="text-sm text-muted-foreground">
          {t("request.details.hint")}
        </p>
      </div>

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
        <Label htmlFor="address">
          {t("field.address")}
          <RequiredMark />
        </Label>
        <Input
          id="address"
          className="h-12 text-base"
          placeholder="Purok 3, Brgy. Poblacion"
          autoComplete="street-address"
          {...fieldAria("address", !!errors.address)}
          {...register("address")}
        />
        <FieldError id="address-error" message={errors.address?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="contactNumber">
          {t("field.mobile")}
          <RequiredMark />
        </Label>
        <Input
          id="contactNumber"
          className="h-12 text-base"
          placeholder="09171234567"
          inputMode="numeric"
          autoComplete="tel"
          {...fieldAria("contactNumber", !!errors.contactNumber, true)}
          {...register("contactNumber")}
        />
        <p id="contactNumber-hint" className="text-sm text-muted-foreground">
          {t("field.mobileHint")}
        </p>
        <FieldError
          id="contactNumber-error"
          message={errors.contactNumber?.message}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="purpose">
          {t("field.purpose")}
          <RequiredMark />
        </Label>
        <Textarea
          id="purpose"
          className="text-base"
          placeholder={t("field.purposePlaceholder")}
          rows={3}
          {...fieldAria("purpose", !!errors.purpose)}
          {...register("purpose")}
        />
        <FieldError id="purpose-error" message={errors.purpose?.message} />
      </div>

      {/* Honeypot: nakatago sa tao at sa screen reader; ang mga bot lang ang pumupuno nito */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>
    </div>
  );
}
