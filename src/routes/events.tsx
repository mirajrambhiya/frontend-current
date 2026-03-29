import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/events")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/events"
      bannerImage={bannerImage}
      title="Events"
    />
  ),
});
