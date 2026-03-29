import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/consent-management/consent-fees")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/consent-management/consent-fees"
      bannerImage={bannerImage}
      title="Consent Fees"
    />
  ),
});
