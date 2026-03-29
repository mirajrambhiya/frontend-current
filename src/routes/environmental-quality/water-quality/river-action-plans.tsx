import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute(
  "/environmental-quality/water-quality/river-action-plans"
)({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/environmental-quality/water-quality/river-action-plans"
      bannerImage={bannerImage}
    />
  ),
});
