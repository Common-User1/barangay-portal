"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { AppHeader } from "@/components/shell/app-header";
import { MobileDrawer } from "@/components/shell/mobile-drawer";
import { SidebarPanel } from "@/components/shell/sidebar-panel";
import { useT } from "@/i18n/use-t";
import { cn } from "@/lib/utils";

export type ShellWidth = "narrow" | "default" | "wide";

const WIDTHS: Record<ShellWidth, string> = {
  narrow: "max-w-2xl",
  default: "max-w-3xl",
  wide: "max-w-6xl",
};

// Balangkas ng mga gumaganang pahina: header, sidebar (drawer sa phone), nilalaman, at footer
export function AppShell({
  width = "default",
  children,
}: {
  width?: ShellWidth;
  children: React.ReactNode;
}) {
  const { t } = useT();
  const pathname = usePathname();

  // Nakatali ang bukas na drawer sa pathname, kaya kusa itong nagsasara kapag lumipat ng pahina
  const [openPath, setOpenPath] = useState<string | null>(null);
  const drawerOpen = openPath === pathname;
  const closeDrawer = () => setOpenPath(null);

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <AppHeader
        variant="shell"
        menuOpen={drawerOpen}
        onMenuClick={() => setOpenPath(drawerOpen ? null : pathname)}
      />

      <div className="flex flex-1">
        <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-64 shrink-0 border-r bg-card lg:block">
          <SidebarPanel />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <main
            id="main-content"
            className={cn(
              "mx-auto w-full flex-1 space-y-6 px-4 py-6 sm:px-6 sm:py-8",
              WIDTHS[width]
            )}
          >
            {children}
          </main>
          <SiteFooter />
        </div>
      </div>

      <MobileDrawer
        open={drawerOpen}
        onClose={closeDrawer}
        label={t("shell.menu.title")}
      >
        <SidebarPanel showBrand onClose={closeDrawer} />
      </MobileDrawer>
    </div>
  );
}
