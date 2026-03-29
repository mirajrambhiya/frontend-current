import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/pollution-index")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/pollution-index"
      bannerImage={bannerImage}
      title="Pollution Index"
    />
  ),
});
