import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/recruitment/jsa-grade-c")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/recruitment/jsa-grade-c"
      bannerImage={bannerImage}
    />
  ),
});
