"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { RequestStatus } from "@/constants/status";
import { useT } from "@/i18n/use-t";
import { formatDate, formatFee } from "@/lib/format";
import { formatDateOnly } from "@/lib/format-date-only";
import { getPickupInfo } from "@/services/pickup.service";
import type { PickupSummary } from "@/types/pickup";

type PickupInfoProps = {
  referenceNo: string;
  status: RequestStatus;
};

const VISIBLE: RequestStatus[] = ["approved", "ready_for_pickup", "released"];

// Bayad at pickup para sa residente: lumalabas pagkatapos maaprubahan ang request
export function PickupInfo({ referenceNo, status }: PickupInfoProps) {
  const { t, locale } = useT();
  const [info, setInfo] = useState<PickupSummary | null>(null);
  const visible = VISIBLE.includes(status);

  // Kukunin ulit kapag nagbago ang status (halimbawa naitakda na ang petsa ng pickup)
  useEffect(() => {
    if (!visible) return;
    let active = true;

    getPickupInfo(referenceNo)
      .then((data) => {
        if (active) setInfo(data);
      })
      .catch(() => {
        // Hindi kritikal: kung hindi makuha, hindi lang ipapakita ang kahon
        if (active) setInfo(null);
      });

    return () => {
      active = false;
    };
  }, [referenceNo, status, visible]);

  if (!visible || !info) return null;

  const isFree = info.fee === 0;
  const isReady = status === "ready_for_pickup";

  return (
    <section
      aria-labelledby={`pickup-heading-${referenceNo}`}
      className={cn(
        "space-y-2 rounded-lg border p-4",
        isReady
          ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950"
          : "bg-muted"
      )}
    >
      <h3 id={`pickup-heading-${referenceNo}`} className="font-semibold">
        {t("pickupinfo.title")}
      </h3>

      <p className="text-sm">
        {t("pickupinfo.fee", { fee: formatFee(info.fee, t("common.free")) })}
        {!isFree &&
          ` · ${t("pickupinfo.payment", {
            status: t(`pay.status.${info.paymentStatus}` as "pay.status.paid"),
          })}`}
      </p>

      {status === "released" ? (
        info.releasedAt && (
          <p className="text-sm font-medium">
            {t("pickupinfo.released", {
              date: formatDate(info.releasedAt, locale),
            })}
          </p>
        )
      ) : info.pickupDate ? (
        <div className="space-y-1">
          <p className="text-sm font-medium">
            {t("pickupinfo.date", {
              date: formatDateOnly(info.pickupDate, locale),
            })}
          </p>
          {info.pickupNote && <p className="text-sm">{info.pickupNote}</p>}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          {t("pickupinfo.pending")}
        </p>
      )}
    </section>
  );
}
