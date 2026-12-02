"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { StepIndicator } from "@/components/requests/step-indicator";
import { DocumentSelectStep } from "@/components/requests/document-select-step";
import { DetailsStep } from "@/components/requests/details-step";
import { ReviewStep } from "@/components/requests/review-step";
import {
  requestSchema,
  STEP_FIELDS,
  type RequestFormValues,
} from "@/lib/validations/request";

const STEP_LABELS = ["Dokumento", "Detalye", "Review", "Isumite"];
const REVIEW_STEP = 2;
const DONE_STEP = 3;

export function RequestForm() {
  const [step, setStep] = useState(0);
  const [referenceNo, setReferenceNo] = useState("");

  const form = useForm<RequestFormValues>({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      documentTypeId: "",
      fullName: "",
      address: "",
      contactNumber: "",
      purpose: "",
    },
    mode: "onTouched",
  });

  async function handleNext() {
    const isValid = await form.trigger(STEP_FIELDS[step]);
    if (isValid) setStep((s) => s + 1);
  }

  function handleBack() {
    setStep((s) => s - 1);
  }

  function onSubmit(values: RequestFormValues) {
    // TODO: ikonekta sa Supabase (services/requests.service.ts)
    console.log("Isinumite:", values);
    setReferenceNo(`BRG-${Date.now().toString().slice(-6)}`);
    setStep(DONE_STEP);
  }

  function handleReset() {
    form.reset();
    setStep(0);
  }

  return (
    <div className="space-y-8">
      <StepIndicator steps={STEP_LABELS} currentStep={step} />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (step === REVIEW_STEP) {
            void form.handleSubmit(onSubmit)(e);
          }
        }}
        className="space-y-6"
        noValidate
      >
        {step === 0 && <DocumentSelectStep form={form} />}
        {step === 1 && <DetailsStep form={form} />}
        {step === REVIEW_STEP && <ReviewStep form={form} />}

        {step === DONE_STEP && (
          <div className="space-y-4 rounded-lg border border-green-200 bg-green-50 p-6 text-center">
            <p className="text-4xl">✓</p>
            <h2 className="text-xl font-semibold">Naisumite na ang request mo!</h2>
            <p className="text-gray-700">
              Reference number: <strong>{referenceNo}</strong>
            </p>
            <Button type="button" variant="outline" onClick={handleReset}>
              Gumawa ng bagong request
            </Button>
          </div>
        )}

        {step < DONE_STEP && (
          <div className="flex justify-between gap-3">
            {step > 0 ? (
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleBack}
              >
                Bumalik
              </Button>
            ) : (
              <span />
            )}

            {step < REVIEW_STEP ? (
              <Button type="button" size="lg" onClick={handleNext}>
                Susunod
              </Button>
            ) : (
              <Button type="submit" size="lg">
                Isumite
              </Button>
            )}
          </div>
        )}
      </form>
    </div>
  );
}