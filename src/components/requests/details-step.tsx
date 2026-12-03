"use client";

import type { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { RequestFormValues } from "@/lib/validations/request";

type Props = {
  form: UseFormReturn<RequestFormValues>;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="text-sm text-destructive">
      {message}
    </p>
  );
}

export function DetailsStep({ form }: Props) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold">Ilagay ang iyong detalye</h2>
        <p className="text-sm text-muted-foreground">
          Siguraduhing tama ang impormasyon.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="fullName">Buong pangalan</Label>
        <Input
          id="fullName"
          className="h-12 text-base"
          placeholder="Juan Dela Cruz"
          autoComplete="name"
          {...register("fullName")}
        />
        <FieldError message={errors.fullName?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Input
          id="address"
          className="h-12 text-base"
          placeholder="Purok 3, Brgy. Poblacion"
          autoComplete="street-address"
          {...register("address")}
        />
        <FieldError message={errors.address?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="contactNumber">Mobile number</Label>
        <Input
          id="contactNumber"
          className="h-12 text-base"
          placeholder="09171234567"
          inputMode="numeric"
          autoComplete="tel"
          {...register("contactNumber")}
        />
        <FieldError message={errors.contactNumber?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="purpose">Para saan ang dokumento?</Label>
        <Textarea
          id="purpose"
          className="text-base"
          placeholder="Halimbawa: Para sa aplikasyon sa trabaho"
          rows={3}
          {...register("purpose")}
        />
        <FieldError message={errors.purpose?.message} />
      </div>
    </div>
  );
}