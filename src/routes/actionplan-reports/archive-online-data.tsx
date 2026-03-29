import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/actionplan-reports/archive-online-data")(
  {
    component: () => (
      <PdfDocumentsGridPage
        routePath="/actionplan-reports/archive-online-data"
        bannerImage={bannerImage}
      />
    ),
  }
);
