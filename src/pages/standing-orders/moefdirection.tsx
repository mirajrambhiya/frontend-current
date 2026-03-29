import PdfDocumentsGridPage from "../../components/PdfDocumentsGridPage";

const standingorders = "/assets/standingorders.svg";

export default function MOEFDirections() {
  return (
    <PdfDocumentsGridPage
      routePath="/standing-orders/moefdirection"
      bannerImage={standingorders}
      title="MOEF Directions"
    />
  );
}
