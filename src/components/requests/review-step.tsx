"use client";

import type { UseFormReturn } from "react-hook-form";
import { DOCUMENT_TYPES } from "@/constants/document-types";
import { formatFee } from "@/lib/format";
import type { RequestFormValues } from "@/lib/validations/request";

type Props = {
  form: UseFormReturn<RequestFormValues>;
};

export function ReviewStep({ form }: Props) {
  const values = form.getValues();
  const document = DOCUMENT_TYPES.find((d) => d.id === values.documentTypeId);

  const rows = [
    { label: "Dokumento", value: document?.name },
    { label: "Bayad", value: document ? formatFee(document.fee) : "" },
    { label: "Pangalan", value: values.fullName },
    { label: "Address", value: values.address },
    { label: "Mobile number", value: values.contactNumber },
    { label: "Layunin", value: values.purpose },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">Suriin ang iyong request</h2>
        <p className="text-sm text-muted-foreground">
          Tingnan kung tama ang lahat bago isumite.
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
