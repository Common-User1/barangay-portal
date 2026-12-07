import type { Metadata } from "next";
import {
  PageContainer,
  PageHeader,
} from "@/components/layout/page-container";
import { TrackForm } from "@/components/requests/track-form";

export const metadata: Metadata = {
  title: "Track your request",
};

export default function TrackPage() {
  return (
    <PageContainer>
      <PageHeader titleKey="track.title" descriptionKey="track.subtitle" />
      <TrackForm />
    </PageContainer>
  );
}
