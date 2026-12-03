"use client";

import type { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { FieldError } from "@/components/ui/field-error";
import { DOCUMENT_TYPES } from "@/constants/document-types";
import { formatFee } from "@/lib/format";
import type { RequestFormValues } from "@/lib/validations/request";

type Props = {
  form: UseFormReturn<RequestFormValues>;
};

export function DocumentSelectStep({ form }: Props) {
  const {
    watch,
    setValue,
    formState: { errors },
  } = form;

  const hasError = !!errors.documentTypeId;

  return (
    <div className="space-y-4">
      <div>
        <h2 id="document-heading" className="text-xl font-semibold">
          Anong dokumento ang kailangan mo?
        </h2>
        <p className="text-sm text-muted-foreground">Pumili ng isa.</p>
      </div>

      <RadioGroup
        aria-labelledby="document-heading"
        aria-invalid={hasError || undefined}
        aria-describedby={hasError ? "documentTypeId-error" : undefined}
        value={watch("documentTypeId")}
        onValueChange={(value) =>
          setValue("documentTypeId", value, { shouldValidate: true })
        }
        className="space-y-3"
      >
        {DOCUMENT_TYPES.map((doc) => (
          <Label
            key={doc.id}
            htmlFor={doc.id}
            className="flex cursor-pointer items-start gap-3 rounded-lg border bg-card p-4 transition-colors hover:bg-surface focus-within:ring-2 focus-within:ring-ring/50 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary-soft has-[[data-state=checked]]:ring-1 has-[[data-state=checked]]:ring-primary"
          >
            <RadioGroupItem value={doc.id} id={doc.id} className="mt-1" />
            <div className="flex-1 space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <p className="text-base font-semibold">{doc.name}</p>
                <p className="text-sm font-semibold text-primary">
                  Bayad: {formatFee(doc.fee)}
                </p>
              </div>
              <p className="text-sm font-normal text-muted-foreground">
                {doc.description}
              </p>
              <p className="text-sm font-normal text-muted-foreground">
                Kailangan: {doc.requirements.join(", ")}
              </p>
            </div>
          </Label>
        ))}
      </RadioGroup>

      <FieldError
        id="documentTypeId-error"
        message={errors.documentTypeId?.message}
      />
    </div>
  );
}
