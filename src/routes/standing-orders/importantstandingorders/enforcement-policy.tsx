import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute(
  "/standing-orders/importantstandingorders/enforcement-policy"
)({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/standing-orders/importantstandingorders/enforcement-policy"
      bannerImage={bannerImage}
    />
  ),
});
