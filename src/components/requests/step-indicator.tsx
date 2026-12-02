import { cn } from "@/lib/utils";

type StepIndicatorProps = {
  steps: string[];
  currentStep: number; // 0-based
};

export function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <nav aria-label="Progreso ng form">
      <ol className="flex items-center gap-2">
        {steps.map((label, index) => {
          const isDone = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <li
              key={label}
              className="flex flex-1 flex-col items-center gap-2"
              aria-current={isCurrent ? "step" : undefined}
            >
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border-2 text-base font-semibold",
                  isDone && "border-green-600 bg-green-600 text-white",
                  isCurrent && "border-blue-600 bg-blue-600 text-white",
                  !isDone && !isCurrent && "border-gray-300 text-gray-500"
                )}
              >
                {isDone ? "✓" : index + 1}
              </div>
              <span
                className={cn(
                  "text-center text-sm",
                  isCurrent ? "font-semibold" : "text-gray-500"
                )}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}