import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/recruitment/all")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/recruitment/all"
      bannerImage={bannerImage}
    />
  ),
});
