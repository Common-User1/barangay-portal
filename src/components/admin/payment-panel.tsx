"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Notice } from "@/components/ui/notice";
import { RequiredMark } from "@/components/ui/required-mark";
import { Textarea } from "@/components/ui/textarea";
import type { RequestStatus } from "@/constants/status";
import { useT } from "@/i18n/use-t";
import { formatDateTime, formatFee } from "@/lib/format";
import { formatDateOnly, todayInManila } from "@/lib/format-date-only";
import { recordPayment, setPickup } from "@/services/admin-requests.service";
import type {
  PaymentInfo,
  PaymentStatus,
  PickupInfo,
  ReleaseInfo,
} from "@/types/admin";

type PaymentPanelProps = {
  requestId: string;
  status: RequestStatus;
  fee: number;
  payment: PaymentInfo;
  pickup: PickupInfo;
  release: ReleaseInfo;
  // Tinatawag pagkatapos ng matagumpay na pag-save, para i-refresh ang pahina
  onChanged: () => void;
};

const PAYMENT_EDITABLE: RequestStatus[] = [
  "under_review",
  "approved",
  "ready_for_pickup",
];
const PICKUP_EDITABLE: RequestStatus[] = ["approved", "ready_for_pickup"];

const SELECT_CLASS =
  "h-12 w-full rounded-md border border-input bg-card px-3 text-base";

// Bayad at pickup. Ang bayad ay para sa mga dokumentong may singil; ang pickup ay pagkatapos ng pag-apruba.
// Ginagamit ito na may `key` na nagbabago tuwing nire-refresh, para sumunod ang mga field sa pinakabagong datos.
export function PaymentPanel({
  requestId,
  status,
  fee,
  payment,
  pickup,
  release,
  onChanged,
}: PaymentPanelProps) {
  const { t, locale } = useT();

  const [payStatus, setPayStatus] = useState<PaymentStatus>(payment.status);
  const [amount, setAmount] = useState(String(payment.amount ?? fee));
  const [receipt, setReceipt] = useState(payment.receiptNo ?? "");
  const [reason, setReason] = useState(payment.note ?? "");
  const [payBusy, setPayBusy] = useState(false);
  const [payError, setPayError] = useState("");
  const [payDone, setPayDone] = useState(false);

  const [pickupDate, setPickupDate] = useState(pickup.date ?? "");
  const [pickupNote, setPickupNote] = useState(pickup.note ?? "");
  const [pickupBusy, setPickupBusy] = useState(false);
  const [pickupError, setPickupError] = useState("");
  const [pickupDone, setPickupDone] = useState(false);

  const isFree = fee === 0;
  const canEditPayment = !isFree && PAYMENT_EDITABLE.includes(status);
  const canEditPickup = PICKUP_EDITABLE.includes(status);

  async function savePayment() {
    setPayError("");
    setPayDone(false);

    const value = Number(amount);
    if (payStatus === "paid") {
      if (!Number.isFinite(value) || value <= 0) {
        setPayError("validation.amount");
        return;
      }
      if (!receipt.trim()) {
        setPayError("validation.receipt");
        return;
      }
    }
    if (payStatus === "waived" && !reason.trim()) {
      setPayError("validation.waiverReason");
      return;
    }

    setPayBusy(true);
    try {
      await recordPayment(requestId, {
        status: payStatus,
        amount: value,
        receiptNo: receipt,
        note: reason,
      });
      setPayDone(true);
      onChanged();
    } catch (err) {
      setPayError(err instanceof Error ? err.message : "error.generic");
    } finally {
      setPayBusy(false);
    }
  }

  async function savePickup() {
    setPickupError("");
    setPickupDone(false);

    if (!pickupDate || pickupDate < todayInManila()) {
      setPickupError("validation.pickupDate");
      return;
    }

    setPickupBusy(true);
    try {
      await setPickup(requestId, pickupDate, pickupNote);
      setPickupDone(true);
      onChanged();
    } catch (err) {
      setPickupError(err instanceof Error ? err.message : "error.generic");
    } finally {
      setPickupBusy(false);
    }
  }

  return (
    <section
      aria-labelledby="payment-heading"
      className="space-y-6 rounded-lg border bg-card p-5 shadow-sm"
    >
      <h2 id="payment-heading" className="text-lg font-semibold">
        {t("pay.title")}
      </h2>

      {/* Bayad */}
      <div className="space-y-3">
        <p className="font-medium">
          {isFree
            ? t("pay.free")
            : t("pay.fee", { fee: formatFee(fee, t("common.free")) })}
        </p>

        {!isFree && payment.status !== "unpaid" && (
          <div className="space-y-1 rounded-md bg-muted p-3 text-sm">
            <p className="font-medium">
              {t(`pay.status.${payment.status}` as "pay.status.paid")}
              {payment.status === "paid" &&
                ` · ${t("pay.summary.paid", {
                  amount: formatFee(payment.amount ?? fee, t("common.free")),
                  receipt: payment.receiptNo ?? "-",
                })}`}
              {payment.status === "waived" &&
                ` · ${t("pay.summary.waived", { reason: payment.note ?? "-" })}`}
            </p>
            {payment.paidAt && (
              <p className="text-muted-foreground">
                {t("pay.recordedBy", {
                  name: payment.recordedByName ?? "-",
                  date: formatDateTime(payment.paidAt, locale),
                })}
              </p>
            )}
          </div>
        )}

        {!isFree && !canEditPayment && (
          <p className="text-sm text-muted-foreground">{t("pay.locked")}</p>
        )}

        {canEditPayment && (
          <div className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="pay-status">{t("pay.status.label")}</Label>
              <select
                id="pay-status"
                className={SELECT_CLASS}
                value={payStatus}
                onChange={(e) => setPayStatus(e.target.value as PaymentStatus)}
              >
                <option value="unpaid" disabled={status === "ready_for_pickup"}>
                  {t("pay.status.unpaid")}
                </option>
                <option value="paid">{t("pay.status.paid")}</option>
                <option value="waived">{t("pay.status.waived")}</option>
              </select>
            </div>

            {payStatus === "paid" && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="pay-amount">
                    {t("pay.amount")}
                    <RequiredMark />
                  </Label>
                  <Input
                    id="pay-amount"
                    className="h-12 bg-card text-base"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pay-receipt">
                    {t("pay.receipt")}
                    <RequiredMark />
                  </Label>
                  <Input
                    id="pay-receipt"
                    className="h-12 bg-card text-base"
                    maxLength={50}
                    placeholder={t("pay.receipt.placeholder")}
                    value={receipt}
                    onChange={(e) => setReceipt(e.target.value)}
                  />
                </div>
              </>
            )}

            {payStatus === "waived" && (
              <div className="space-y-2">
                <Label htmlFor="pay-reason">
                  {t("pay.waiverReason")}
                  <RequiredMark />
                </Label>
                <Textarea
                  id="pay-reason"
                  className="bg-card text-base"
                  rows={2}
                  maxLength={300}
                  placeholder={t("pay.waiverReason.placeholder")}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>
            )}

            <FieldError message={payError} />
            {payDone && <Notice variant="success">{t("pay.saved")}</Notice>}

            <Button type="button" disabled={payBusy} onClick={savePayment}>
              {payBusy ? t("review.saving") : t("pay.save")}
            </Button>
          </div>
        )}
      </div>

      {/* Pickup */}
      <div className="space-y-3 border-t pt-5">
        <h3 className="font-semibold">{t("pickup.title")}</h3>

        {pickup.date && (
          <div className="space-y-1 rounded-md bg-muted p-3 text-sm">
            <p className="font-medium">
              {t("pickup.summary", {
                date: formatDateOnly(pickup.date, locale),
              })}
            </p>
            {pickup.note && <p>{pickup.note}</p>}
          </div>
        )}

        {!canEditPickup && !pickup.date && (
          <p className="text-sm text-muted-foreground">
            {t("pickup.afterApproval")}
          </p>
        )}

        {canEditPickup && (
          <div className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="pickup-date">
                {t("pickup.date")}
                <RequiredMark />
              </Label>
              <Input
                id="pickup-date"
                type="date"
                className="h-12 bg-card text-base"
                min={todayInManila()}
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pickup-note">{t("pickup.note")}</Label>
              <Textarea
                id="pickup-note"
                className="bg-card text-base"
                rows={2}
                maxLength={300}
                placeholder={t("pickup.note.placeholder")}
                value={pickupNote}
                onChange={(e) => setPickupNote(e.target.value)}
              />
            </div>

            <FieldError message={pickupError} />
            {pickupDone && <Notice variant="success">{t("pickup.saved")}</Notice>}

            <Button type="button" disabled={pickupBusy} onClick={savePickup}>
              {pickupBusy ? t("review.saving") : t("pickup.save")}
            </Button>
          </div>
        )}
      </div>

      {/* Release (nakatala na) */}
      {release.at && (
        <p className="rounded-md bg-muted p-3 text-sm font-medium" role="status">
          {t("release.done", {
            name: release.to ?? "-",
            type:
              release.toType === "representative"
                ? t("release.type.representative")
                : t("release.type.resident"),
            date: formatDateTime(release.at, locale),
            staff: release.byName ?? "-",
          })}
        </p>
      )}
    </section>
  );
}
