import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/recruitment/final-mark-list")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/recruitment/final-mark-list"
      bannerImage={bannerImage}
    />
  ),
});
