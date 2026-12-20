"use client";

import { Camera, Check, CircleAlert, Upload, X, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RequiredMark } from "@/components/ui/required-mark";
import { Spinner } from "@/components/ui/spinner";
import { requirementLabel } from "@/constants/requirements";
import { useT } from "@/i18n/use-t";
import { ACCEPTED_MIME, MAX_FILES_PER_REQUIREMENT } from "@/lib/upload-validation";
import { cn } from "@/lib/utils";
import type { DocumentRequirement, UploadItem } from "@/types/uploads";

type UploadStepProps = {
  requirements: DocumentRequirement[];
  items: Record<string, UploadItem[]>;
  limitErrors: Record<string, boolean>;
  // Mga requirement na kulang pa (para i-highlight)
  missingKeys: string[];
  onAdd: (key: string, files: File[]) => void;
  onRetry: (key: string, id: string) => void;
  onRemove: (key: string, id: string) => void;
};

function formatSize(bytes: number) {
  return bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

type FileButtonProps = {
  icon: LucideIcon;
  label: string;
  accept: string;
  camera?: boolean;
  multiple?: boolean;
  onFiles: (files: File[]) => void;
};

// Ang <label> ang mukhang button; ang nakatagong input ang tumatanggap ng keyboard focus
function FileButton({ icon: Icon, label, accept, camera, multiple, onFiles }: FileButtonProps) {
  return (
    <label className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-md border bg-card px-4 text-sm font-medium transition-colors hover:bg-muted focus-within:ring-2 focus-within:ring-ring/50">
      <Icon aria-hidden="true" className="size-4" />
      {label}
      <input
        type="file"
        accept={accept}
        capture={camera ? "environment" : undefined}
        multiple={multiple}
        className="sr-only"
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          // Para makapili ulit ng parehong file kung kinakailangan
          event.target.value = "";
          if (files.length > 0) onFiles(files);
        }}
      />
    </label>
  );
}

export function UploadStep({
  requirements,
  items,
  limitErrors,
  missingKeys,
  onAdd,
  onRetry,
  onRemove,
}: UploadStepProps) {
  const { t, tMessage } = useT();

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold">{t("request.upload.heading")}</h2>
        <p className="text-sm text-muted-foreground">
          {t("request.upload.hint")}
        </p>
      </div>

      {requirements.map((requirement) => {
        const list = items[requirement.key] ?? [];
        const headingId = `req-${requirement.key}`;
        const missing = missingKeys.includes(requirement.key);

        return (
          <section
            key={requirement.key}
            aria-labelledby={headingId}
            className={cn(
              "space-y-3 rounded-lg border bg-card p-4",
              missing && "border-destructive"
            )}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 id={headingId} className="font-semibold">
                {requirementLabel(requirement.key, t)}
                {requirement.isRequired && <RequiredMark />}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t("request.upload.limit", { n: MAX_FILES_PER_REQUIREMENT })}
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <FileButton
                icon={Camera}
                label={t("request.upload.takePhoto")}
                accept="image/*"
                camera
                onFiles={(files) => onAdd(requirement.key, files)}
              />
              <FileButton
                icon={Upload}
                label={t("request.upload.chooseFile")}
                accept={ACCEPTED_MIME.join(",")}
                multiple
                onFiles={(files) => onAdd(requirement.key, files)}
              />
            </div>

            {list.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                {t("request.upload.none")}
              </p>
            ) : (
              <ul className="space-y-2" aria-live="polite">
                {list.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-md border p-3"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="truncate text-sm font-medium">{item.name}</p>
                      <p
                        className={cn(
                          "flex items-center gap-1.5 text-sm",
                          item.status === "error"
                            ? "text-destructive"
                            : "text-muted-foreground"
                        )}
                      >
                        {item.status === "uploading" && (
                          <>
                            <Spinner className="size-4" />
                            {t("request.upload.uploading")}
                          </>
                        )}
                        {item.status === "done" && (
                          <>
                            <Check
                              aria-hidden="true"
                              className="size-4 text-green-700 dark:text-green-400"
                            />
                            {t("request.upload.uploaded")} · {formatSize(item.size)}
                          </>
                        )}
                        {item.status === "error" && (
                          <>
                            <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
                            {tMessage(item.errorKey ?? "upload.error.failed")}
                          </>
                        )}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {item.status === "error" && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => onRetry(requirement.key, item.id)}
                        >
                          {t("common.retry")}
                        </Button>
                      )}
                      <Button
                        type="button"
                        variant="outline"
                        className="size-9 px-0 [@media(pointer:coarse)]:w-11"
                        aria-label={t("request.upload.remove", { name: item.name })}
                        onClick={() => onRemove(requirement.key, item.id)}
                      >
                        <X aria-hidden="true" className="size-4" />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {limitErrors[requirement.key] && (
              <p role="alert" className="flex items-start gap-1.5 text-sm text-destructive">
                <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                {t("upload.error.limit", { n: MAX_FILES_PER_REQUIREMENT })}
              </p>
            )}
          </section>
        );
      })}
    </div>
  );
}
