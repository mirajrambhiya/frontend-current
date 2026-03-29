import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/recruitment/personal-interview-grade-a")(
  {
    component: () => (
      <PdfDocumentsGridPage
        routePath="/recruitment/personal-interview-grade-a"
        bannerImage={bannerImage}
      />
    ),
  }
);
