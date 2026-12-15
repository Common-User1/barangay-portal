"use client";

import { Notice } from "@/components/ui/notice";
import type { MessageKey } from "@/i18n/messages";
import { useT } from "@/i18n/use-t";

const SECTIONS: { titleKey: MessageKey; bodyKey: MessageKey }[] = [
  { titleKey: "privacy.collect.title", bodyKey: "privacy.collect.body" },
  { titleKey: "privacy.purpose.title", bodyKey: "privacy.purpose.body" },
  { titleKey: "privacy.access.title", bodyKey: "privacy.access.body" },
  { titleKey: "privacy.retention.title", bodyKey: "privacy.retention.body" },
  { titleKey: "privacy.rights.title", bodyKey: "privacy.rights.body" },
  { titleKey: "privacy.contact.title", bodyKey: "privacy.contact.body" },
];

export function PrivacyContent() {
  const { t } = useT();

  return (
    <div className="space-y-6">
      <Notice variant="info">{t("privacy.demo")}</Notice>

      <div className="space-y-4">
        {SECTIONS.map((section) => (
          <section
            key={section.titleKey}
            className="space-y-1 rounded-lg border bg-card p-5 shadow-sm"
          >
            <h2 className="text-lg font-semibold">{t(section.titleKey)}</h2>
            <p className="text-muted-foreground">{t(section.bodyKey)}</p>
          </section>
        ))}
      </div>

      <p className="text-sm text-muted-foreground">{t("privacy.updated")}</p>
    </div>
  );
}
