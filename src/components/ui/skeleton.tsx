import { cn } from "@/lib/utils";

// Hugis na pumapalit habang kinukuha pa ang data
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-pulse rounded-md bg-muted", className)}
    />
  );
}
