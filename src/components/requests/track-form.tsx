"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/ui/field-error";
import { StatusBadge } from "@/components/requests/status-badge";
import { StatusTimeline } from "@/components/requests/status-timeline";
import { fieldAria } from "@/lib/form-aria";
import { getRequestByReference } from "@/services/requests.service";
import type { TrackedRequest } from "@/types/request";

export function TrackForm() {
  const [referenceNo, setReferenceNo] = useState("");
  const [result, setResult] = useState<TrackedRequest | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = referenceNo.trim();

    setResult(null);
    setError("");

    if (!value) {
      setError("Ilagay ang reference number mo.");
      return;
    }

    setLoading(true);
    try {
      const data = await getRequestByReference(value);
      if (data) {
        setResult(data);
      } else {
        setError(
          "Walang nahanap na request sa reference number na iyan. Tingnan kung tama ang pagkakasulat, halimbawa BRG-123456-AB12."
        );
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "May nangyaring problema."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-3" noValidate>
        <Label htmlFor="referenceNo">Reference number</Label>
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
            {loading ? "Hinahanap..." : "Hanapin"}
          </Button>
        </div>
        <p id="referenceNo-hint" className="text-sm text-muted-foreground">
          Makikita ang reference number sa screen pagkatapos mong isumite ang
          request.
        </p>
        <FieldError id="referenceNo-error" message={error} />
      </form>

      <div aria-live="polite">
        {result && (
          <section className="space-y-6 rounded-xl border bg-card p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">{result.documentName}</h2>
                <p className="text-sm text-muted-foreground">
                  Reference number: {result.referenceNo}
                </p>
              </div>
              <StatusBadge status={result.status} />
            </div>

            <StatusTimeline status={result.status} history={result.history} />
          </section>
        )}
      </div>
    </div>
  );
}
