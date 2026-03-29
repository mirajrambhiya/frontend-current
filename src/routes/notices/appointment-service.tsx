import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/notices/appointment-service")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/notices/appointment-service"
      bannerImage={bannerImage}
      title="Appointment & Service"
    />
  ),
});
