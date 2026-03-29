import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute(
  "/actionplan-reports/state-environment-plan"
)({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/actionplan-reports/state-environment-plan"
      bannerImage={bannerImage}
    />
  ),
});
