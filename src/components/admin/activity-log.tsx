"use client";

import { STATUS_LABEL_KEYS } from "@/constants/status";
import type { MessageKey } from "@/i18n/messages";
import { useT } from "@/i18n/use-t";
import { formatDateTime } from "@/lib/format";
import type { AdminHistoryEntry } from "@/types/admin";

const ROLE_KEYS: Record<string, MessageKey> = {
  resident: "role.resident",
  staff: "role.staff",
  admin: "role.admin",
};

// Talaan ng bawat aksyon sa request: ano ang nangyari, kailan, at kung sino ang gumawa.
// Para sa staff lang; hindi ipinapakita sa residente ang pangalan ng staff.
export function ActivityLog({ entries }: { entries: AdminHistoryEntry[] }) {
  const { t, locale } = useT();
  const newestFirst = [...entries].reverse();

  return (
    <section
      aria-labelledby="activity-heading"
      className="space-y-4 rounded-lg border bg-card p-5 shadow-sm"
    >
      <h2 id="activity-heading" className="text-lg font-semibold">
        {t("activity.title")}
      </h2>

      <ol className="space-y-4">
        {newestFirst.map((entry, index) => {
          const title =
            entry.action === "submitted"
              ? t("activity.submitted")
              : entry.action === "resident_upload"
                ? t("activity.residentUpload")
                : t(STATUS_LABEL_KEYS[entry.status]);
          const roleKey = entry.actorRole ? ROLE_KEYS[entry.actorRole] : null;
          const who = entry.actorName
            ? `${t("activity.by", { name: entry.actorName })}${
                roleKey ? ` (${t(roleKey)})` : ""
              }`
            : roleKey
              ? t(roleKey)
              : t("activity.system");

          return (
            <li key={index} className="space-y-1 border-l-2 pl-4">
              <p className="font-medium">{title}</p>
              <p className="text-sm text-muted-foreground">
                {formatDateTime(entry.createdAt, locale)} · {who}
              </p>
              {entry.comment && (
                <p className="rounded-md bg-muted p-3 text-sm text-foreground">
                  {entry.comment}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
