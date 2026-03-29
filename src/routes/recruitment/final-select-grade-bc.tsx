import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/recruitment/final-select-grade-bc")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/recruitment/final-select-grade-bc"
      bannerImage={bannerImage}
    />
  ),
});
