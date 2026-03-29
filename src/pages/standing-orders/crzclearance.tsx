import PdfDocumentsGridPage from "../../components/PdfDocumentsGridPage";

const standingorders = "/assets/standingorders.svg";

export default function CRZClearance() {
  return (
    <PdfDocumentsGridPage
      routePath="/standing-orders/crzclearance"
      bannerImage={standingorders}
      title="CRZ Clearance by MOEF, Forest and Climate Change"
    />
  );
}
