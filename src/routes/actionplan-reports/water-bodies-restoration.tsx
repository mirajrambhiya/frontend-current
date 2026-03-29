import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute(
  "/actionplan-reports/water-bodies-restoration"
)({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/actionplan-reports/water-bodies-restoration"
      bannerImage={bannerImage}
    />
  ),
});
