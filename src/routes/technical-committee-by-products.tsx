import { createFileRoute } from "@tanstack/react-router";
import PdfDocumentsGridPage from "@/components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export const Route = createFileRoute("/technical-committee-by-products")({
  component: () => (
    <PdfDocumentsGridPage
      routePath="/technical-committee-by-products"
      bannerImage={bannerImage}
      title="Technical Committee By-Products"
    />
  ),
});
