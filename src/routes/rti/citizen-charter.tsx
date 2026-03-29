import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/rti/citizen-charter")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/rti/citizen-charter"
      bannerImage={bannerImage}
      title="Citizen Charter"
    />
  ),
});
