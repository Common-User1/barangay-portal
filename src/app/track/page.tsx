import type { Metadata } from "next";
import {
  AppPage,
  PageHeader,
} from "@/components/layout/page-container";
import { TrackForm } from "@/components/requests/track-form";

export const metadata: Metadata = {
  title: "Track your request",
};

export default function TrackPage() {
  return (
    <AppPage width="narrow">
      <PageHeader titleKey="track.title" descriptionKey="track.subtitle" />
      <TrackForm />
    </AppPage>
  );
}
