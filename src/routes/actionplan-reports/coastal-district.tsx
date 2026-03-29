import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/actionplan-reports/coastal-district")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/actionplan-reports/coastal-district"
      bannerImage={bannerImage}
    />
  ),
});
