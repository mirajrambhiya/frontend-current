import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/reports-documents/technical-reports")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/reports-documents/technical-reports"
      bannerImage={bannerImage}
    />
  ),
});
