import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute(
  "/standing-orders/importantstandingorders/legal"
)({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/standing-orders/importantstandingorders/legal"
      bannerImage={bannerImage}
    />
  ),
});
