"use client";

import type { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { DOCUMENT_TYPES } from "@/constants/document-types";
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

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">Anong dokumento ang kailangan mo?</h2>
        <p className="text-sm text-muted-foreground">Pumili ng isa.</p>
      </div>

      <RadioGroup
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
            className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 hover:bg-surface"
          >
            <RadioGroupItem value={doc.id} id={doc.id} className="mt-1" />
            <div className="space-y-1">
              <p className="text-base font-semibold">{doc.name}</p>
              <p className="text-sm font-normal text-muted-foreground">
                {doc.description}
              </p>
              <p className="text-sm font-normal text-muted-foreground">
                Bayad: {doc.fee === 0 ? "Libre" : `₱${doc.fee}`}
              </p>
              <p className="text-sm font-normal text-muted-foreground">
                Kailangan: {doc.requirements.join(", ")}
              </p>
            </div>
          </Label>
        ))}
      </RadioGroup>

      {errors.documentTypeId && (
        <p role="alert" className="text-sm text-destructive">
          {errors.documentTypeId.message}
        </p>
      )}
    </div>
  );
}