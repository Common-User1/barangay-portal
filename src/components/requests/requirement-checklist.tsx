"use client";

import { Check } from "lucide-react";
import { requirementLabel } from "@/constants/requirements";
import { useT } from "@/i18n/use-t";
import type { DocumentRequirement } from "@/types/uploads";

// Listahan ng kailangan para sa napiling dokumento: ano ang i-u-upload at ano ang dadalhin
export function RequirementChecklist({
  requirements,
}: {
  requirements: DocumentRequirement[];
}) {
  const { t } = useT();

  if (requirements.length === 0) return null;

  const groups = [
    {
      title: t("checklist.upload"),
      items: requirements.filter((r) => r.mode === "upload"),
    },
    {
      title: t("checklist.inPerson"),
      items: requirements.filter((r) => r.mode === "in_person"),
    },
  ].filter((group) => group.items.length > 0);

  return (
    <section
      aria-labelledby="checklist-heading"
      className="space-y-4 rounded-lg border bg-primary-soft p-4"
    >
      <h3 id="checklist-heading" className="font-semibold">
        {t("checklist.title")}
      </h3>

      {groups.map((group) => (
        <div key={group.title} className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">
            {group.title}
          </p>
          <ul className="space-y-1">
            {group.items.map((item) => (
              <li key={item.key} className="flex items-start gap-2">
                <Check
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-primary"
                />
                <span>{requirementLabel(item.key, t)}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
