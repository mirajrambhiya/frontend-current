import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/recruitment/temporary-select-grade-bc")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/recruitment/temporary-select-grade-bc"
      bannerImage={bannerImage}
    />
  ),
});
