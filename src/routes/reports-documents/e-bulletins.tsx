import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/reports-documents/e-bulletins")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/reports-documents/e-bulletins"
      bannerImage={bannerImage}
    />
  ),
});
