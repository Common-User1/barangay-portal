import { CircleAlert, CircleCheck, Info } from "lucide-react";
import { cn } from "@/lib/utils";

type NoticeVariant = "success" | "error" | "info";

const VARIANTS = {
  success: {
    icon: CircleCheck,
    box: "border-green-200 bg-green-50 text-green-900",
    iconClass: "text-green-700",
    role: "status",
  },
  error: {
    icon: CircleAlert,
    box: "border-red-200 bg-red-50 text-red-900",
    iconClass: "text-destructive",
    role: "alert",
  },
  info: {
    icon: Info,
    box: "border-blue-200 bg-primary-soft text-blue-900",
    iconClass: "text-primary",
    role: "status",
  },
} as const;

type NoticeProps = {
  variant?: NoticeVariant;
  title?: string;
  children: React.ReactNode;
  className?: string;
};

export function Notice({
  variant = "info",
  title,
  children,
  className,
}: NoticeProps) {
  const config = VARIANTS[variant];
  const Icon = config.icon;

  return (
    <div
      role={config.role}
      className={cn(
        "flex gap-3 rounded-lg border p-4 text-base",
        config.box,
        className
      )}
    >
      <Icon
        aria-hidden="true"
        className={cn("mt-0.5 size-5 shrink-0", config.iconClass)}
      />
      <div className="space-y-1">
        {title && <p className="font-semibold">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}
