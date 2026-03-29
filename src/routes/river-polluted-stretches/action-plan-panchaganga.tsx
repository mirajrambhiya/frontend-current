import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute(
  "/river-polluted-stretches/action-plan-panchaganga"
)({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/river-polluted-stretches/action-plan-panchaganga"
      bannerImage={bannerImage}
    />
  ),
});
