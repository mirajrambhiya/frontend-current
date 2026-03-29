import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/consent-management/sectorial-approach")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/consent-management/sectorial-approach"
      bannerImage={bannerImage}
      title="Sectorial Approach"
    />
  ),
});
