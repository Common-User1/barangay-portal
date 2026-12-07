"use client";

import { Check } from "lucide-react";
import { useT } from "@/i18n/use-t";
import { cn } from "@/lib/utils";

type StepIndicatorProps = {
  steps: string[];
  currentStep: number; // 0-based
};

export function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  const { t } = useT();

  return (
    <nav aria-label={t("request.progress")}>
      <ol className="flex items-start gap-2">
        {steps.map((label, index) => {
          const isDone = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <li
              key={index}
              className="flex flex-1 flex-col items-center gap-2"
              aria-current={isCurrent ? "step" : undefined}
            >
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border-2 text-base font-semibold",
                  isDone && "border-green-700 bg-green-700 text-white",
                  isCurrent &&
                    "border-primary bg-primary text-primary-foreground",
                  !isDone &&
                    !isCurrent &&
                    "border-input bg-card text-muted-foreground"
                )}
              >
                {isDone ? (
                  <Check aria-hidden="true" className="size-5" />
                ) : (
                  index + 1
                )}
              </div>
              <span
                className={cn(
                  "text-center text-sm",
                  isCurrent
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground"
                )}
              >
                {label}
                {isDone && (
                  <span className="sr-only"> {t("step.done")}</span>
                )}
                {isCurrent && (
                  <span className="sr-only"> {t("step.current")}</span>
                )}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
