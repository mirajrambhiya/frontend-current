import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/recruitment/other-notices")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/recruitment/other-notices"
      bannerImage={bannerImage}
    />
  ),
});
