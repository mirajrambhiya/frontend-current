import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute(
  "/standing-orders/importantstandingorders/ec-public-hearing-crz"
)({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/standing-orders/importantstandingorders/ec-public-hearing-crz"
      bannerImage={bannerImage}
    />
  ),
});
