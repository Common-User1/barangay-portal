"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RequiredMark } from "@/components/ui/required-mark";
import { Textarea } from "@/components/ui/textarea";
import { useT } from "@/i18n/use-t";
import { releaseRequest } from "@/services/admin-requests.service";

type ReleasePanelProps = {
  requestId: string;
  residentName: string;
  onChanged: () => void;
};

// Pagbibigay ng dokumento: itinatala kung sino ang kumuha at kinukumpirma na may sinuring ID
export function ReleasePanel({
  requestId,
  residentName,
  onChanged,
}: ReleasePanelProps) {
  const { t } = useT();
  const [name, setName] = useState(residentName);
  const [type, setType] = useState<"resident" | "representative">("resident");
  const [idChecked, setIdChecked] = useState(false);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function confirm() {
    setError("");

    if (name.trim().length < 2) {
      setError("validation.claimantName");
      return;
    }
    if (!idChecked) {
      setError("validation.idChecked");
      return;
    }

    setBusy(true);
    try {
      await releaseRequest(requestId, {
        claimantName: name.trim(),
        claimantType: type,
        note,
      });
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "error.generic");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      aria-labelledby="release-heading"
      className="space-y-4 rounded-lg border bg-card p-5 shadow-sm"
    >
      <div>
        <h2 id="release-heading" className="text-lg font-semibold">
          {t("release.title")}
        </h2>
        <p className="text-sm text-muted-foreground">{t("release.hint")}</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="release-type">{t("release.type")}</Label>
        <select
          id="release-type"
          className="h-12 w-full rounded-md border border-input bg-card px-3 text-base"
          value={type}
          onChange={(e) => setType(e.target.value as "resident" | "representative")}
        >
          <option value="resident">{t("release.type.resident")}</option>
          <option value="representative">
            {t("release.type.representative")}
          </option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="release-name">
          {t("release.name")}
          <RequiredMark />
        </Label>
        <Input
          id="release-name"
          className="h-12 bg-card text-base"
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="release-note">{t("release.note")}</Label>
        <Textarea
          id="release-note"
          className="bg-card text-base"
          rows={2}
          maxLength={300}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="release-id"
          type="checkbox"
          className="mt-1 size-5 accent-primary"
          checked={idChecked}
          onChange={(e) => setIdChecked(e.target.checked)}
        />
        <Label htmlFor="release-id">
          {t("release.idChecked")}
          <RequiredMark />
        </Label>
      </div>

      <FieldError message={error} />

      <Button type="button" size="lg" disabled={busy} onClick={confirm}>
        {busy ? t("review.saving") : t("release.confirm")}
      </Button>
    </section>
  );
}
