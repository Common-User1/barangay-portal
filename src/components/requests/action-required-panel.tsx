"use client";

import { useEffect, useState } from "react";
import { CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Notice } from "@/components/ui/notice";
import { Spinner } from "@/components/ui/spinner";
import { UploadStep } from "@/components/requests/upload-step";
import { requirementLabel } from "@/constants/requirements";
import { useRequirementUploads } from "@/hooks/use-requirement-uploads";
import { useT } from "@/i18n/use-t";
import { fieldAria } from "@/lib/form-aria";
import {
  attachDocuments,
  getMissingRequirements,
} from "@/services/attach.service";
import type { DocumentRequirement } from "@/types/uploads";

type ActionRequiredPanelProps = {
  referenceNo: string;
  // Kung ang naka-login ay ang may-ari, hindi na hihingin ang mobile number
  isOwner: boolean;
  // Tinatawag pagkatapos maipadala ang mga file (para i-refresh ng pinanggalingan)
  onDone: () => void;
};

// Lumalabas kapag humihingi ang barangay ng kulang na file: ano ang hinihiling, i-upload, at ipadala
export function ActionRequiredPanel({
  referenceNo,
  isOwner,
  onDone,
}: ActionRequiredPanelProps) {
  const { t, tMessage } = useT();
  const uploads = useRequirementUploads();

  const [missing, setMissing] = useState<string[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [reload, setReload] = useState(0);
  const [mobile, setMobile] = useState("");
  const [lackingKeys, setLackingKeys] = useState<string[]>([]);
  // Susi ng salin o buong mensahe; isinasalin ng FieldError
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let active = true;

    getMissingRequirements(referenceNo)
      .then((keys) => {
        if (!active) return;
        setMissing(keys);
        setLoadError("");
      })
      .catch((err) => {
        if (!active) return;
        setLoadError(err instanceof Error ? err.message : "error.generic");
      });

    return () => {
      active = false;
    };
  }, [referenceNo, reload]);

  async function handleSend(keys: string[]) {
    setError("");

    if (uploads.isBusy) {
      setError("validation.upload.busy");
      return;
    }

    const lacking = keys.filter(
      (key) => !(uploads.items[key] ?? []).some((i) => i.status === "done")
    );
    setLackingKeys(lacking);

    if (lacking.length > 0) {
      setError(
        t("validation.upload.missing", {
          items: lacking.map((key) => requirementLabel(key, t)).join(", "),
        })
      );
      return;
    }

    if (!isOwner && !/^09\d{9}$/.test(mobile.trim())) {
      setError("validation.mobile");
      return;
    }

    setSending(true);
    try {
      await attachDocuments(
        referenceNo,
        isOwner ? null : mobile.trim(),
        uploads.session(),
        uploads.payload(keys)
      );
      uploads.reset();
      setLackingKeys([]);
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : "error.generic");
    } finally {
      setSending(false);
    }
  }

  if (loadError) {
    return (
      <div className="space-y-3">
        <Notice variant="error">{tMessage(loadError)}</Notice>
        <Button
          type="button"
          variant="outline"
          onClick={() => setReload((n) => n + 1)}
        >
          {t("common.retry")}
        </Button>
      </div>
    );
  }

  if (missing === null) {
    return (
      <div role="status" className="flex items-center gap-2 text-muted-foreground">
        <Spinner />
        {t("common.loading")}
      </div>
    );
  }

  if (missing.length === 0) return null;

  const requirements: DocumentRequirement[] = missing.map((key, index) => ({
    key,
    mode: "upload",
    isRequired: true,
    sortOrder: index,
  }));
  const mobileId = `attach-mobile-${referenceNo}`;

  return (
    <section
      aria-labelledby={`action-heading-${referenceNo}`}
      className="space-y-4 rounded-lg border border-orange-200 bg-orange-50 p-4 dark:border-orange-800 dark:bg-orange-950"
    >
      <div className="flex gap-3">
        <CircleAlert
          aria-hidden="true"
          className="mt-0.5 size-5 shrink-0 text-orange-700 dark:text-orange-300"
        />
        <div className="space-y-1">
          <h3
            id={`action-heading-${referenceNo}`}
            className="font-semibold"
          >
            {t("action.required.title")}
          </h3>
          <p className="text-sm">{t("action.required.body")}</p>
        </div>
      </div>

      <UploadStep
        requirements={requirements}
        items={uploads.items}
        limitErrors={uploads.limitErrors}
        missingKeys={lackingKeys}
        onAdd={uploads.add}
        onRetry={uploads.retry}
        onRemove={uploads.remove}
      />

      {!isOwner && (
        <div className="space-y-2">
          <Label htmlFor={mobileId}>{t("action.required.mobile")}</Label>
          <Input
            id={mobileId}
            className="h-12 bg-card text-base"
            placeholder="09171234567"
            inputMode="numeric"
            autoComplete="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            {...fieldAria(mobileId, false, true)}
          />
          <p
            id={`${mobileId}-hint`}
            className="text-sm text-muted-foreground"
          >
            {t("action.required.mobileHint")}
          </p>
        </div>
      )}

      <FieldError message={error} />

      <Button
        type="button"
        size="lg"
        disabled={sending}
        onClick={() => handleSend(missing)}
      >
        {sending ? t("action.required.sending") : t("action.required.send")}
      </Button>
    </section>
  );
}
