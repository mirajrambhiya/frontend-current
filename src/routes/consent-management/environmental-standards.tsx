import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute(
  "/consent-management/environmental-standards"
)({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/consent-management/environmental-standards"
      bannerImage={bannerImage}
      title="Environmental Standards"
    />
  ),
});
