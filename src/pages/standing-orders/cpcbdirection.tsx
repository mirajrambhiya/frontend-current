import PdfDocumentsGridPage from "../../components/PdfDocumentsGridPage";

const standingorders = "/assets/standingorders.svg";

export default function CPCBDirections() {
  return (
    <PdfDocumentsGridPage
      routePath="/standing-orders/cpcbdirection"
      bannerImage={standingorders}
      title="CPCB Directions"
    />
  );
}
