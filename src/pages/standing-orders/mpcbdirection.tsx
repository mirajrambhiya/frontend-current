import PdfDocumentsGridPage from "../../components/PdfDocumentsGridPage";

const standingorders = "/assets/standingorders.svg";

export default function MPCBDirections() {
  return (
    <PdfDocumentsGridPage
      routePath="/standing-orders/mpcbdirection"
      bannerImage={standingorders}
      title="MPCB Directions"
    />
  );
}
