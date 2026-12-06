"use client";

import { cn } from "@/lib/utils";
import type { Lang, MessageKey } from "@/i18n/messages";
import { setLanguage, useT } from "@/i18n/use-t";

const OPTIONS: { value: Lang; label: string; nameKey: MessageKey }[] = [
  { value: "en", label: "EN", nameKey: "pref.english" },
  { value: "fil", label: "FIL", nameKey: "pref.filipino" },
];

export function LanguageToggle({ className }: { className?: string }) {
  const { t, lang } = useT();

  return (
    <div
      role="group"
      aria-label={t("pref.language")}
      className={cn(
        "inline-flex rounded-md border border-input p-0.5",
        className
      )}
    >
      {OPTIONS.map((option) => {
        const active = lang === option.value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            aria-label={t(option.nameKey)}
            onClick={() => setLanguage(option.value)}
            className={cn(
              "min-h-9 rounded px-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:bg-muted"
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
