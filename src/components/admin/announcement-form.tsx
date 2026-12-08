"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RequiredMark } from "@/components/ui/required-mark";
import { Textarea } from "@/components/ui/textarea";
import { useT } from "@/i18n/use-t";
import { fieldAria } from "@/lib/form-aria";
import {
  announcementSchema,
  type AnnouncementFormValues,
} from "@/lib/validations/announcement";

type AnnouncementFormProps = {
  idPrefix: string;
  defaultValues?: AnnouncementFormValues;
  submitLabel: string;
  resetOnSuccess?: boolean;
  onSubmit: (values: AnnouncementFormValues) => Promise<boolean>;
  onCancel?: () => void;
};

const EMPTY: AnnouncementFormValues = {
  title: "",
  body: "",
  isPublished: true,
};

export function AnnouncementForm({
  idPrefix,
  defaultValues = EMPTY,
  submitLabel,
  resetOnSuccess = false,
  onSubmit,
  onCancel,
}: AnnouncementFormProps) {
  const { t } = useT();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AnnouncementFormValues>({
    resolver: zodResolver(announcementSchema),
    defaultValues,
  });

  async function submit(values: AnnouncementFormValues) {
    const ok = await onSubmit(values);
    if (ok && resetOnSuccess) reset(EMPTY);
  }

  const titleId = `${idPrefix}-title`;
  const bodyId = `${idPrefix}-body`;
  const publishedId = `${idPrefix}-published`;

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
      <div className="space-y-2">
        <Label htmlFor={titleId}>
          {t("ann.field.title")}
          <RequiredMark />
        </Label>
        <Input
          id={titleId}
          className="h-12 bg-card text-base"
          placeholder={t("ann.field.titlePlaceholder")}
          {...fieldAria(titleId, !!errors.title)}
          {...register("title")}
        />
        <FieldError id={`${titleId}-error`} message={errors.title?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor={bodyId}>
          {t("ann.field.body")}
          <RequiredMark />
        </Label>
        <Textarea
          id={bodyId}
          className="bg-card text-base"
          rows={4}
          placeholder={t("ann.field.bodyPlaceholder")}
          {...fieldAria(bodyId, !!errors.body)}
          {...register("body")}
        />
        <FieldError id={`${bodyId}-error`} message={errors.body?.message} />
      </div>

      <div className="flex items-start gap-3">
        <input
          id={publishedId}
          type="checkbox"
          className="mt-1 size-5 accent-primary"
          {...register("isPublished")}
        />
        <Label htmlFor={publishedId}>{t("ann.field.publish")}</Label>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? t("ann.saving") : submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" size="lg" variant="outline" onClick={onCancel}>
            {t("common.cancel")}
          </Button>
        )}
      </div>
    </form>
  );
}
