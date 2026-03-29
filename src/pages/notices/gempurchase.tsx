import PdfDocumentsGridPage from "../../components/PdfDocumentsGridPage";

const standingorders = "/assets/standingorders.svg";

function GemPurchase() {
  return (
    <PdfDocumentsGridPage
      routePath="/notices/gempurchase"
      bannerImage={standingorders}
      title="Gem Purchase"
    />
  );
}

export default GemPurchase;
