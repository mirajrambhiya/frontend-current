import PdfDocumentsGridPage from "../../components/PdfDocumentsGridPage";

const standingorders = "/assets/standingorders.svg";

function Miscellaneous() {
  return (
    <PdfDocumentsGridPage
      routePath="/other-links/miscellaneous"
      bannerImage={standingorders}
      title="Miscellaneous"
    />
  );
}

export default Miscellaneous;
