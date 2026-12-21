"use client";

import { STATUS_LABEL_KEYS } from "@/constants/status";
import type { MessageKey } from "@/i18n/messages";
import { useT } from "@/i18n/use-t";
import { formatDateTime } from "@/lib/format";
import type { AdminEvent, AdminHistoryEntry } from "@/types/admin";

const ROLE_KEYS: Record<string, MessageKey> = {
  resident: "role.resident",
  staff: "role.staff",
  admin: "role.admin",
};

const EVENT_KEYS: Record<string, MessageKey> = {
  payment_paid: "activity.event.payment_paid",
  payment_waived: "activity.event.payment_waived",
  payment_unpaid: "activity.event.payment_unpaid",
  pickup_set: "activity.event.pickup_set",
  certificate_issued: "activity.event.certificate_issued",
  certificate_revoked: "activity.event.certificate_revoked",
};

type Item = {
  key: string;
  time: string;
  title: string;
  who: string;
  comment: string | null;
};

// Talaan ng bawat aksyon sa request: ano ang nangyari, kailan, at kung sino ang gumawa.
// Pinagsasama ang mga pagpapalit ng status at ang mga aksyon sa bayad at pickup.
// Para sa staff lang; hindi ipinapakita sa residente ang pangalan ng staff.
export function ActivityLog({
  entries,
  events = [],
}: {
  entries: AdminHistoryEntry[];
  events?: AdminEvent[];
}) {
  const { t, locale } = useT();

  function describeWho(name: string | null, role: string | null) {
    const roleKey = role ? ROLE_KEYS[role] : null;
    if (name) {
      return `${t("activity.by", { name })}${roleKey ? ` (${t(roleKey)})` : ""}`;
    }
    return roleKey ? t(roleKey) : t("activity.system");
  }

  const items: Item[] = [
    ...entries.map((entry, index) => ({
      key: `h-${index}`,
      time: entry.createdAt,
      title:
        entry.action === "submitted"
          ? t("activity.submitted")
          : entry.action === "resident_upload"
            ? t("activity.residentUpload")
            : t(STATUS_LABEL_KEYS[entry.status]),
      who: describeWho(entry.actorName, entry.actorRole),
      comment: entry.comment,
    })),
    ...events.map((event) => ({
      key: `e-${event.id}`,
      time: event.createdAt,
      title: EVENT_KEYS[event.action] ? t(EVENT_KEYS[event.action]) : event.action,
      who: describeWho(event.actorName, event.actorRole),
      comment: event.detail,
    })),
  ].sort((a, b) => b.time.localeCompare(a.time));

  return (
    <section
      aria-labelledby="activity-heading"
      className="space-y-4 rounded-lg border bg-card p-5 shadow-sm"
    >
      <h2 id="activity-heading" className="text-lg font-semibold">
        {t("activity.title")}
      </h2>

      <ol className="space-y-4">
        {items.map((item) => (
          <li key={item.key} className="space-y-1 border-l-2 pl-4">
            <p className="font-medium">{item.title}</p>
            <p className="text-sm text-muted-foreground">
              {formatDateTime(item.time, locale)} · {item.who}
            </p>
            {item.comment && (
              <p className="rounded-md bg-muted p-3 text-sm text-foreground">
                {item.comment}
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
