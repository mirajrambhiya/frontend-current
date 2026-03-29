import PdfDocumentsGridPage from "../../components/PdfDocumentsGridPage";

const standingorders = "/assets/standingorders.svg";

function CessRules() {
  return (
    <PdfDocumentsGridPage
      routePath="/other-links/cess"
      bannerImage={standingorders}
      title="Cess Act and Rules"
    />
  );
}

export default CessRules;
