import PdfDocumentsGridPage from "../../components/PdfDocumentsGridPage";

const standingorders = "/assets/standingorders.svg";

function OilSpills() {
  return (
    <PdfDocumentsGridPage
      routePath="/other-links/oil-spills"
      bannerImage={standingorders}
      title="Oil Spills"
    />
  );
}

export default OilSpills;
