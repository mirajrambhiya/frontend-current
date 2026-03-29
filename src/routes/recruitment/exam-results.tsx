import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/recruitment/exam-results")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/recruitment/exam-results"
      bannerImage={bannerImage}
    />
  ),
});
