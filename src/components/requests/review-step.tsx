"use client";

import type { UseFormReturn } from "react-hook-form";
import { DOCUMENT_TYPES } from "@/constants/document-types";
import type { RequestFormValues } from "@/lib/validations/request";

type Props = {
  form: UseFormReturn<RequestFormValues>;
};

export function ReviewStep({ form }: Props) {
  const values = form.getValues();
  const document = DOCUMENT_TYPES.find((d) => d.id === values.documentTypeId);

  const rows = [
    { label: "Dokumento", value: document?.name },
    {
      label: "Bayad",
      value: document ? (document.fee === 0 ? "Libre" : `₱${document.fee}`) : "",
    },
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

      <dl className="divide-y rounded-lg border">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-3 gap-2 p-4">
            <dt className="text-sm text-muted-foreground">{row.label}</dt>
            <dd className="col-span-2 text-base font-medium">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}