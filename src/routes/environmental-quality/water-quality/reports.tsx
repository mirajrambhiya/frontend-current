import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute(
  "/environmental-quality/water-quality/reports"
)({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/environmental-quality/water-quality/reports"
      bannerImage={bannerImage}
    />
  ),
});
