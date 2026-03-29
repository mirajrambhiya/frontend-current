import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute(
  "/environmental-quality/air-quality/emission-inventory-reports"
)({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/environmental-quality/air-quality/emission-inventory-reports"
      bannerImage={bannerImage}
    />
  ),
});
