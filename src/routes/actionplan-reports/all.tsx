import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/actionplan-reports/all")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/actionplan-reports/all"
      bannerImage={bannerImage}
    />
  ),
});
