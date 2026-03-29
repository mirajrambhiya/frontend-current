import PdfDocumentsGridPage from "../../components/PdfDocumentsGridPage";

const standingorders = "/assets/standingorders.svg";

export default function StateGovtDirections() {
  return (
    <PdfDocumentsGridPage
      routePath="/standing-orders/stategovtdirection"
      bannerImage={standingorders}
      title="State Govt. Directions"
    />
  );
}
