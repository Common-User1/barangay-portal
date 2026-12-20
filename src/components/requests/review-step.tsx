"use client";

import Link from "next/link";
import type { UseFormReturn } from "react-hook-form";
import { DOCUMENT_TYPES } from "@/constants/document-types";
import { useT } from "@/i18n/use-t";
import { formatFee } from "@/lib/format";
import { FieldError } from "@/components/ui/field-error";
import { Label } from "@/components/ui/label";
import { RequiredMark } from "@/components/ui/required-mark";
import { fieldAria } from "@/lib/form-aria";
import type { RequestFormValues } from "@/lib/validations/request";

type Props = {
  form: UseFormReturn<RequestFormValues>;
  // Mga file na na-upload: label ng requirement at ang mga pangalan ng file
  files?: { label: string; value: string }[];
};

export function ReviewStep({ form, files = [] }: Props) {
  const { t } = useT();
  const {
    register,
    formState: { errors },
  } = form;
  const values = form.getValues();
  const document = DOCUMENT_TYPES.find((d) => d.id === values.documentTypeId);

  const rows = [
    { label: t("review.document"), value: document?.name },
    {
      label: t("review.fee"),
      value: document ? formatFee(document.fee, t("common.free")) : "",
    },
    { label: t("review.name"), value: values.fullName },
    { label: t("review.address"), value: values.address },
    { label: t("review.mobile"), value: values.contactNumber },
    { label: t("review.purpose"), value: values.purpose },
    ...files,
  ];

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">{t("request.review.heading")}</h2>
        <p className="text-sm text-muted-foreground">
          {t("request.review.hint")}
        </p>
      </div>

      <dl className="divide-y rounded-lg border bg-card">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid gap-1 p-4 sm:grid-cols-3 sm:gap-2"
          >
            <dt className="text-sm text-muted-foreground">{row.label}</dt>
            <dd className="break-words text-base font-medium sm:col-span-2">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="space-y-3 rounded-lg border bg-card p-4">
        <h3 className="font-semibold">{t("privacy.title")}</h3>
        <p className="text-sm text-muted-foreground">
          {t("privacy.notice.summary")}
        </p>
        <div className="flex items-start gap-3">
          <input
            id="consent"
            type="checkbox"
            className="mt-1 size-5 accent-primary"
            {...fieldAria("consent", !!errors.consent)}
            {...register("consent")}
          />
          <Label htmlFor="consent">
            <span>
              {t("privacy.consent.before")}{" "}
              <Link
                href="/privacy"
                target="_blank"
                rel="noopener"
                className="text-primary underline"
              >
                {t("privacy.consent.link")}
              </Link>{" "}
              {t("privacy.consent.after")}
              <RequiredMark />
            </span>
          </Label>
        </div>
        <FieldError id="consent-error" message={errors.consent?.message} />
      </div>
    </div>
  );
}
