"use client";

import Link from "next/link";
import {
  ClipboardList,
  FileText,
  Search,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnnouncementsSection } from "@/components/announcements/announcements-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { AppHeader } from "@/components/shell/app-header";
import { DOCUMENT_TYPES } from "@/constants/document-types";
import type { MessageKey } from "@/i18n/messages";
import { useT } from "@/i18n/use-t";
import { formatFee } from "@/lib/format";

type Step = {
  icon: LucideIcon;
  titleKey: MessageKey;
  descriptionKey: MessageKey;
};

const HOW_IT_WORKS: Step[] = [
  {
    icon: FileText,
    titleKey: "home.how.1.title",
    descriptionKey: "home.how.1.desc",
  },
  {
    icon: ClipboardList,
    titleKey: "home.how.2.title",
    descriptionKey: "home.how.2.desc",
  },
  {
    icon: Search,
    titleKey: "home.how.3.title",
    descriptionKey: "home.how.3.desc",
  },
];

export function HomePage() {
  const { t } = useT();

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader variant="public" />

      <main id="main-content" className="flex-1">
        <section className="border-b bg-primary-soft">
          <div className="mx-auto max-w-5xl space-y-6 px-4 py-14 text-center sm:px-6 sm:py-20">
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              {t("home.hero.title")}
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              {t("home.hero.subtitle")}
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 px-8 text-base">
                <Link href="/requests/new">{t("common.requestDocument")}</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 px-8 text-base"
              >
                <Link href="/track">{t("common.trackRequest")}</Link>
              </Button>
            </div>
          </div>
        </section>

        <AnnouncementsSection />

        <section className="bg-card px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-5xl space-y-8">
            <h2 className="text-center text-2xl font-semibold">
              {t("home.how.title")}
            </h2>
            <ol className="grid gap-6 sm:grid-cols-3">
              {HOW_IT_WORKS.map((item, index) => {
                const Icon = item.icon;

                return (
                  <li
                    key={item.titleKey}
                    className="space-y-3 rounded-lg border bg-surface p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <span className="text-sm font-medium text-muted-foreground">
                        {t("home.how.step", { n: index + 1 })}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold">
                      {t(item.titleKey)}
                    </h3>
                    <p className="text-muted-foreground">
                      {t(item.descriptionKey)}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="bg-surface px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-5xl space-y-8">
            <h2 className="text-center text-2xl font-semibold">
              {t("home.docs.title")}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {DOCUMENT_TYPES.map((doc) => (
                <li
                  key={doc.id}
                  className="flex gap-4 rounded-lg border bg-card p-5 shadow-sm"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <FileText aria-hidden="true" className="size-5" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold">{doc.name}</h3>
                    <p className="text-muted-foreground">
                      {t(doc.descriptionKey)}
                    </p>
                    <p className="text-sm font-medium">
                      {t("common.fee")}: {formatFee(doc.fee, t("common.free"))}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
