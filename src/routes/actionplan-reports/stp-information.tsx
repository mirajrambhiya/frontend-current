import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/actionplan-reports/stp-information")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/actionplan-reports/stp-information"
      bannerImage={bannerImage}
    />
  ),
});
