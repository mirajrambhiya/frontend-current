import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/consent-management/auto-renewal")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/consent-management/auto-renewal"
      bannerImage={bannerImage}
      title="Auto Renewal"
    />
  ),
});
