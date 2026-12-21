"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/ui/field-error";
import { Notice } from "@/components/ui/notice";
import { ActionRequiredPanel } from "@/components/requests/action-required-panel";
import { PickupInfo } from "@/components/requests/pickup-info";
import { StatusBadge } from "@/components/requests/status-badge";
import { StatusTimeline } from "@/components/requests/status-timeline";
import { useT } from "@/i18n/use-t";
import { fieldAria } from "@/lib/form-aria";
import { getRequestByReference } from "@/services/requests.service";
import type { TrackedRequest } from "@/types/request";

export function TrackForm() {
  const { t } = useT();
  const [referenceNo, setReferenceNo] = useState("");
  const [result, setResult] = useState<TrackedRequest | null>(null);
  // Susi ng salin o mensahe; isinasalin ng FieldError
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  // keepResult: iwasang mawala ang resulta habang nire-refresh (pagkatapos magpadala ng mga file)
  async function lookup(value: string, keepResult = false) {
    if (!keepResult) {
      setResult(null);
      setNotice("");
    }
    setError("");
    setLoading(true);

    try {
      const data = await getRequestByReference(value);
      if (data) {
        setResult(data);
      } else {
        setResult(null);
        setError("track.error.notFound");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "error.generic");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = referenceNo.trim();

    if (!value) {
      setResult(null);
      setNotice("");
      setError("track.error.empty");
      return;
    }

    await lookup(value);
  }

  async function handleSent() {
    setNotice("action.required.done");
    if (result) await lookup(result.referenceNo, true);
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-3" noValidate>
        <Label htmlFor="referenceNo">{t("track.label")}</Label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            id="referenceNo"
            className="h-12 bg-card text-base"
            placeholder="BRG-123456-AB12"
            autoComplete="off"
            value={referenceNo}
            onChange={(e) => setReferenceNo(e.target.value)}
            {...fieldAria("referenceNo", !!error, true)}
          />
          <Button type="submit" size="lg" disabled={loading}>
            {loading ? t("track.searching") : t("track.search")}
          </Button>
        </div>
        <p id="referenceNo-hint" className="text-sm text-muted-foreground">
          {t("track.hint")}
        </p>
        <FieldError id="referenceNo-error" message={error} />
      </form>

      <div aria-live="polite" className="space-y-4">
        {notice && <Notice variant="success">{t("action.required.done")}</Notice>}

        {result && (
          <section className="space-y-6 rounded-xl border bg-card p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">{result.documentName}</h2>
                <p className="text-sm text-muted-foreground">
                  {t("common.referenceLine", { ref: result.referenceNo })}
                </p>
              </div>
              <StatusBadge status={result.status} />
            </div>

            <StatusTimeline status={result.status} history={result.history} />

            <PickupInfo
              referenceNo={result.referenceNo}
              status={result.status}
            />

            {result.status === "needs_info" && (
              <ActionRequiredPanel
                referenceNo={result.referenceNo}
                isOwner={false}
                onDone={handleSent}
              />
            )}
          </section>
        )}
      </div>
    </div>
  );
}
