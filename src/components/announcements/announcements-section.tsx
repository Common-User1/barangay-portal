"use client";

import { useEffect, useState } from "react";
import { Megaphone } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useT } from "@/i18n/use-t";
import { formatDate } from "@/lib/format";
import { listPublishedAnnouncements } from "@/services/announcements.service";
import type { Announcement } from "@/types/announcement";

export function AnnouncementsSection() {
  const { t, locale } = useT();

  // null = naglo-load pa
  const [items, setItems] = useState<Announcement[] | null>(null);

  useEffect(() => {
    let active = true;

    listPublishedAnnouncements(3)
      .then((data) => {
        if (active) setItems(data);
      })
      .catch(() => {
        // Hindi kritikal ang mga abiso, kaya itatago na lang ang seksyon
        if (active) setItems([]);
      });

    return () => {
      active = false;
    };
  }, []);

  if (items && items.length === 0) return null;

  return (
    <section
      aria-labelledby="announcements-heading"
      className="border-b bg-card px-4 py-10 sm:px-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        <h2
          id="announcements-heading"
          className="flex items-center gap-2 text-2xl font-semibold"
        >
          <Megaphone aria-hidden="true" className="size-6 text-primary" />
          {t("home.announcements.title")}
        </h2>

        {items === null ? (
          <div role="status" className="grid gap-4 md:grid-cols-3">
            <span className="sr-only">{t("home.announcements.loading")}</span>
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="space-y-3 rounded-lg border bg-surface p-5"
              >
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-16 w-full" />
              </div>
            ))}
          </div>
        ) : (
          <ul className="grid gap-4 md:grid-cols-3">
            {items.map((item) => (
              <li
                key={item.id}
                className="space-y-2 rounded-lg border bg-surface p-5"
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {formatDate(item.createdAt, locale)}
                </p>
                <p className="whitespace-pre-line break-words">{item.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
