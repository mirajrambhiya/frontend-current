import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/actionplan-reports/archive-area-based")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/actionplan-reports/archive-area-based"
      bannerImage={bannerImage}
    />
  ),
});
