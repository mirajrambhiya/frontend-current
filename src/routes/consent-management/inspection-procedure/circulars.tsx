import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute(
  "/consent-management/inspection-procedure/circulars"
)({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/consent-management/inspection-procedure/circulars"
      bannerImage={bannerImage}
      title="Circulars"
    />
  ),
});
