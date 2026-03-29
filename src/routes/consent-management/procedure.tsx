import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/consent-management/procedure")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/consent-management/procedure"
      bannerImage={bannerImage}
      title="Procedure"
    />
  ),
});
