import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/recruitment/document-verification")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/recruitment/document-verification"
      bannerImage={bannerImage}
    />
  ),
});
