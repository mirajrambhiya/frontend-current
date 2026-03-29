import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/reports-documents/annual-reports")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/reports-documents/annual-reports"
      bannerImage={bannerImage}
    />
  ),
});
