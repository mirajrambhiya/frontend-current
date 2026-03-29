import PdfDocumentsGridPage from "../../components/PdfDocumentsGridPage";

const standingorders = "/assets/standingorders.svg";

export default function Circulars() {
  return (
    <PdfDocumentsGridPage
      routePath="/standing-orders/circulars"
      bannerImage={standingorders}
      title="Circulars"
    />
  );
}
