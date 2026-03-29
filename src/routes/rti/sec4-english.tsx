import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/rti/sec4-english")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/rti/sec4-english"
      bannerImage={bannerImage}
      title="Section 4 (English)"
    />
  ),
});
