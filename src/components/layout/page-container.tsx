"use client";

import { cn } from "@/lib/utils";
import { SiteFooter } from "@/components/layout/site-footer";
import { AppHeader } from "@/components/shell/app-header";
import { AppShell, type ShellWidth } from "@/components/shell/app-shell";
import type { MessageKey } from "@/i18n/messages";
import { useT } from "@/i18n/use-t";

type PageContainerProps = {
  size?: "narrow" | "default";
  children: React.ReactNode;
};

// Iisang balangkas ng mga pampublikong pahina: header, background, lapad, at footer
export function PageContainer({
  size = "default",
  children,
}: PageContainerProps) {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <AppHeader variant="public" />
      <main
        id="main-content"
        className={cn(
          "mx-auto w-full flex-1 space-y-6 px-4 py-8 sm:px-6 sm:py-10",
          size === "narrow" ? "max-w-md" : "max-w-2xl"
        )}
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

type PageHeaderProps = {
  // Susi ng salin (mas mainam), o ordinaryong teksto
  titleKey?: MessageKey;
  descriptionKey?: MessageKey;
  title?: string;
  description?: string;
};

export function PageHeader({
  titleKey,
  descriptionKey,
  title,
  description,
}: PageHeaderProps) {
  const { t } = useT();
  const heading = titleKey ? t(titleKey) : title;
  const text = descriptionKey ? t(descriptionKey) : description;

  return (
    <header className="space-y-2">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        {heading}
      </h1>
      {text && <p className="text-muted-foreground">{text}</p>}
    </header>
  );
}

export function FormCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm sm:p-8">
      {children}
    </div>
  );
}

// Para sa mga gumaganang pahina (request, track, My requests): may sidebar at header
export function AppPage({
  width = "default",
  children,
}: {
  width?: ShellWidth;
  children: React.ReactNode;
}) {
  return <AppShell width={width}>{children}</AppShell>;
}
