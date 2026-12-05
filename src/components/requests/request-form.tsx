"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { StepIndicator } from "@/components/requests/step-indicator";
import { DocumentSelectStep } from "@/components/requests/document-select-step";
import { DetailsStep } from "@/components/requests/details-step";
import { ReviewStep } from "@/components/requests/review-step";
import { useAuth } from "@/hooks/use-auth";
import { createRequest } from "@/services/requests.service";
import {
  requestSchema,
  STEP_FIELDS,
  type RequestFormValues,
} from "@/lib/validations/request";

const STEP_LABELS = ["Dokumento", "Detalye", "Review", "Isumite"];
const REVIEW_STEP = 2;
const DONE_STEP = 3;

export function RequestForm() {
  const { profile } = useAuth();
  const [step, setStep] = useState(0);
  const [referenceNo, setReferenceNo] = useState("");
  const [submitError, setSubmitError] = useState("");

  const topRef = useRef<HTMLDivElement>(null);
  const previousStep = useRef(step);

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

  // Kapag lumipat ng hakbang, umakyat sa itaas ng form (mahalaga sa phone)
  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    topRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }, [step]);

  async function handleNext() {
    const isValid = await form.trigger(STEP_FIELDS[step]);
    if (isValid) setStep((s) => s + 1);
  }

  function handleBack() {
    setStep((s) => s - 1);
  }

  async function onSubmit(values: RequestFormValues) {
    setSubmitError("");
    try {
      const { referenceNo } = await createRequest(values);
      setReferenceNo(referenceNo);
      setStep(DONE_STEP);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "May nangyaring problema."
      );
    }
  }

  function handleReset() {
    form.reset();
    setSubmitError("");
    setStep(0);
  }

  return (
    <div ref={topRef} className="scroll-mt-24 space-y-8">
      <StepIndicator steps={STEP_LABELS} currentStep={step} />

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          // Isusumite lang kapag nasa Review step
          if (step === REVIEW_STEP) {
            await form.handleSubmit(onSubmit)(e);
          }
        }}
        className="space-y-6"
        noValidate
      >
        {step === 0 && <DocumentSelectStep form={form} />}
        {step === 1 && <DetailsStep form={form} />}
        {step === REVIEW_STEP && <ReviewStep form={form} />}

        {step === DONE_STEP && (
          <div
            role="status"
            className="space-y-4 rounded-lg border border-green-200 bg-green-50 p-6 text-center"
          >
            <CircleCheck
              aria-hidden="true"
              className="mx-auto size-12 text-green-700"
            />
            <h2 className="text-xl font-semibold">
              Naisumite na ang request mo!
            </h2>
            <p className="text-foreground">
              Reference number:{" "}
              <strong className="rounded-md border bg-card px-2 py-1 tracking-wide">
                {referenceNo}
              </strong>
            </p>
            <p className="text-sm text-muted-foreground">
              Itago ang reference number na ito para masubaybayan ang request
              mo.
            </p>
            {profile && (
              <p className="text-sm text-muted-foreground">
                Nakatala rin ito sa account mo.{" "}
                <Link
                  href="/dashboard"
                  className="font-medium text-primary underline"
                >
                  Tingnan sa Aking mga request
                </Link>
              </p>
            )}
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild>
                <Link href="/track">Subaybayan ang request</Link>
              </Button>
              <Button type="button" variant="outline" onClick={handleReset}>
                Gumawa ng bagong request
              </Button>
            </div>
          </div>
        )}

        {step < DONE_STEP && (
          <>
            <FieldError message={submitError} />

            <div className="flex justify-between gap-3">
              {step > 0 ? (
                <Button
                  key="back"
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
                <Button
                  key="next"
                  type="button"
                  size="lg"
                  onClick={handleNext}
                >
                  Susunod
                </Button>
              ) : (
                <Button
                  key="submit"
                  type="submit"
                  size="lg"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? "Isinusumite..." : "Isumite"}
                </Button>
              )}
            </div>
          </>
        )}
      </form>
    </div>
  );
}
