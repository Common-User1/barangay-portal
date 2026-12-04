import type { Metadata } from "next";
import {
  PageContainer,
  PageHeader,
} from "@/components/layout/page-container";
import { TrackForm } from "@/components/requests/track-form";

export const metadata: Metadata = {
  title: "Subaybayan ang request",
};

export default function TrackPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Subaybayan ang request"
        description="Ilagay ang reference number na nakuha mo pagkatapos mag-request para makita ang status."
      />
      <TrackForm />
    </PageContainer>
  );
}
