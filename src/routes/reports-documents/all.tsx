import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/reports-documents/all")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/reports-documents/all"
      bannerImage={bannerImage}
    />
  ),
});
