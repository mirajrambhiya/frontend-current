import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute(
  "/actionplan-reports/archive-air-water-quality"
)({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/actionplan-reports/archive-air-water-quality"
      bannerImage={bannerImage}
    />
  ),
});
