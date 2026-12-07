"use client";

import type { UseFormReturn } from "react-hook-form";
import { DOCUMENT_TYPES } from "@/constants/document-types";
import { useT } from "@/i18n/use-t";
import { formatFee } from "@/lib/format";
import type { RequestFormValues } from "@/lib/validations/request";

type Props = {
  form: UseFormReturn<RequestFormValues>;
};

export function ReviewStep({ form }: Props) {
  const { t } = useT();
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
    </div>
  );
}
