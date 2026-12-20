"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { StepIndicator } from "@/components/requests/step-indicator";
import { DocumentSelectStep } from "@/components/requests/document-select-step";
import { DetailsStep } from "@/components/requests/details-step";
import { UploadStep } from "@/components/requests/upload-step";
import { ReviewStep } from "@/components/requests/review-step";
import { requirementLabel } from "@/constants/requirements";
import { useAuth } from "@/hooks/use-auth";
import { useRequirementUploads } from "@/hooks/use-requirement-uploads";
import type { MessageKey } from "@/i18n/messages";
import { useT } from "@/i18n/use-t";
import { createRequest } from "@/services/requests.service";
import { listDocumentRequirements } from "@/services/requirements.service";
import type { DocumentRequirement } from "@/types/uploads";
import {
  requestSchema,
  STEP_FIELDS,
  type RequestFormValues,
} from "@/lib/validations/request";

type StepId = "document" | "details" | "upload" | "review" | "done";

const STEP_LABEL_KEYS: Record<StepId, MessageKey> = {
  document: "request.step.document",
  details: "request.step.details",
  upload: "request.step.upload",
  review: "request.step.review",
  done: "request.step.submit",
};

const DOCUMENT_FIELDS = STEP_FIELDS[0];
const DETAIL_FIELDS = STEP_FIELDS[1];

export function RequestForm() {
  const { t } = useT();
  const { profile } = useAuth();
  const uploads = useRequirementUploads();

  const [stepIndex, setStepIndex] = useState(0);
  const [referenceNo, setReferenceNo] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [missingKeys, setMissingKeys] = useState<string[]>([]);
  // Susi ng salin o buong mensahe; isinasalin ng FieldError
  const [uploadNotice, setUploadNotice] = useState("");

  // Mga requirement ng bawat dokumento (galing sa database)
  const [requirements, setRequirements] = useState<Record<
    string,
    DocumentRequirement[]
  > | null>(null);
  const [requirementsError, setRequirementsError] = useState("");
  const [requirementsReload, setRequirementsReload] = useState(0);

  const topRef = useRef<HTMLDivElement>(null);
  const previousStep = useRef(stepIndex);

  const form = useForm<RequestFormValues>({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      documentTypeId: "",
      fullName: "",
      address: "",
      contactNumber: "",
      purpose: "",
      consent: false,
      website: "",
    },
    mode: "onTouched",
  });

  useEffect(() => {
    let active = true;

    listDocumentRequirements()
      .then((data) => {
        if (!active) return;
        setRequirements(data);
        setRequirementsError("");
      })
      .catch((error) => {
        if (!active) return;
        setRequirementsError(
          error instanceof Error ? error.message : "error.generic"
        );
      });

    return () => {
      active = false;
    };
  }, [requirementsReload]);

  // Mga hakbang ayon sa napiling dokumento: nilalaktawan ang upload kung walang ia-upload
  const documentTypeId = useWatch({
    control: form.control,
    name: "documentTypeId",
  });
  const forDocument =
    (requirements && documentTypeId ? requirements[documentTypeId] : null) ?? [];
  const uploadRequirements = forDocument.filter((r) => r.mode === "upload");
  const flow: StepId[] = [
    "document",
    "details",
    ...(uploadRequirements.length > 0 ? (["upload"] as StepId[]) : []),
    "review",
    "done",
  ];
  const currentId = flow[Math.min(stepIndex, flow.length - 1)];

  // Kapag lumipat ng hakbang, umakyat sa itaas ng form (mahalaga sa phone)
  useEffect(() => {
    if (previousStep.current === stepIndex) return;
    previousStep.current = stepIndex;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    topRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }, [stepIndex]);

  function handleDocumentChange(id: string) {
    // Iba ang mga requirement ng ibang dokumento, kaya sisimulan ulit ang mga upload
    if (id !== form.getValues("documentTypeId")) {
      uploads.reset();
      setMissingKeys([]);
      setUploadNotice("");
    }
  }

  async function handleNext() {
    if (currentId === "document") {
      const valid = await form.trigger(DOCUMENT_FIELDS);
      if (valid && requirements) setStepIndex((i) => i + 1);
      return;
    }

    if (currentId === "details") {
      const valid = await form.trigger(DETAIL_FIELDS);
      if (valid) setStepIndex((i) => i + 1);
      return;
    }

    if (currentId === "upload") {
      if (uploads.isBusy) {
        setUploadNotice("validation.upload.busy");
        return;
      }

      const missing = uploadRequirements
        .filter(
          (r) =>
            r.isRequired &&
            !(uploads.items[r.key] ?? []).some((i) => i.status === "done")
        )
        .map((r) => r.key);

      setMissingKeys(missing);

      if (missing.length > 0) {
        setUploadNotice(
          t("validation.upload.missing", {
            items: missing.map((key) => requirementLabel(key, t)).join(", "),
          })
        );
        return;
      }

      setUploadNotice("");
      setStepIndex((i) => i + 1);
    }
  }

  function handleBack() {
    setStepIndex((i) => Math.max(0, i - 1));
  }

  async function onSubmit(values: RequestFormValues) {
    setSubmitError("");
    try {
      const { referenceNo } = await createRequest(values, {
        uploadSession: uploads.session(),
        files: uploads.payload(uploadRequirements.map((r) => r.key)),
      });
      setReferenceNo(referenceNo);
      setStepIndex(flow.length - 1);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "error.generic"
      );
    }
  }

  function handleReset() {
    form.reset();
    uploads.reset();
    setSubmitError("");
    setMissingKeys([]);
    setUploadNotice("");
    setStepIndex(0);
  }

  const fileRows = uploadRequirements.map((r) => ({
    label: requirementLabel(r.key, t),
    value:
      (uploads.items[r.key] ?? [])
        .filter((item) => item.status === "done")
        .map((item) => item.name)
        .join(", ") || "-",
  }));

  const showActions = currentId !== "done";

  return (
    <div ref={topRef} className="scroll-mt-24 space-y-8">
      <StepIndicator
        steps={flow.map((id) => t(STEP_LABEL_KEYS[id]))}
        currentStep={stepIndex}
      />

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          // Isusumite lang kapag nasa Review step
          if (currentId === "review") {
            await form.handleSubmit(onSubmit)(e);
          }
        }}
        className="space-y-6"
        noValidate
      >
        {currentId === "document" && (
          <DocumentSelectStep
            form={form}
            requirements={requirements}
            requirementsError={requirementsError}
            onRetryRequirements={() => setRequirementsReload((n) => n + 1)}
            onDocumentChange={handleDocumentChange}
          />
        )}
        {currentId === "details" && <DetailsStep form={form} />}
        {currentId === "upload" && (
          <>
            <UploadStep
              requirements={uploadRequirements}
              items={uploads.items}
              limitErrors={uploads.limitErrors}
              missingKeys={missingKeys}
              onAdd={uploads.add}
              onRetry={uploads.retry}
              onRemove={uploads.remove}
            />
            <FieldError message={uploadNotice} />
          </>
        )}
        {currentId === "review" && <ReviewStep form={form} files={fileRows} />}

        {currentId === "done" && (
          <div
            role="status"
            className="space-y-4 rounded-lg border border-green-200 bg-green-50 p-6 text-center dark:border-green-800 dark:bg-green-950"
          >
            <CircleCheck
              aria-hidden="true"
              className="mx-auto size-12 text-green-700 dark:text-green-400"
            />
            <h2 className="text-xl font-semibold">{t("request.done.title")}</h2>
            <p className="text-foreground">
              {t("request.done.reference")}{" "}
              <strong className="rounded-md border bg-card px-2 py-1 tracking-wide">
                {referenceNo}
              </strong>
            </p>
            <p className="text-sm text-muted-foreground">
              {t("request.done.keep")}
            </p>
            {profile && (
              <p className="text-sm text-muted-foreground">
                {t("request.done.account")}{" "}
                <Link
                  href="/dashboard"
                  className="font-medium text-primary underline"
                >
                  {t("request.done.accountLink")}
                </Link>
              </p>
            )}
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild>
                <Link href="/track">{t("request.done.track")}</Link>
              </Button>
              <Button type="button" variant="outline" onClick={handleReset}>
                {t("request.done.new")}
              </Button>
            </div>
          </div>
        )}

        {showActions && (
          <>
            <FieldError message={submitError} />

            <div className="flex justify-between gap-3">
              {stepIndex > 0 ? (
                <Button
                  key="back"
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={handleBack}
                >
                  {t("btn.back")}
                </Button>
              ) : (
                <span />
              )}

              {currentId !== "review" ? (
                <Button
                  key="next"
                  type="button"
                  size="lg"
                  disabled={currentId === "document" && !requirements}
                  onClick={handleNext}
                >
                  {t("btn.next")}
                </Button>
              ) : (
                <Button
                  key="submit"
                  type="submit"
                  size="lg"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting
                    ? t("btn.submitting")
                    : t("btn.submit")}
                </Button>
              )}
            </div>
          </>
        )}
      </form>
    </div>
  );
}
