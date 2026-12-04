import { cn } from "@/lib/utils";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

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
      <SiteHeader />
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
  title: string;
  description?: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="space-y-2">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
      </h1>
      {description && <p className="text-muted-foreground">{description}</p>}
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
