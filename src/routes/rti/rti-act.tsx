import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/rti/rti-act")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/rti/rti-act"
      bannerImage={bannerImage}
      title="Right To Information Act 2005"
    />
  ),
});
