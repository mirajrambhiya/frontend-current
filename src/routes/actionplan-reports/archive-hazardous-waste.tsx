import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute(
  "/actionplan-reports/archive-hazardous-waste"
)({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/actionplan-reports/archive-hazardous-waste"
      bannerImage={bannerImage}
    />
  ),
});
