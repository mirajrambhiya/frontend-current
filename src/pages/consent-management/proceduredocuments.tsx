import PdfDocumentsGridPage from "../../components/PdfDocumentsGridPage";

const standingorders = "/assets/standingorders.svg";

function ProcedureDocuments() {
  return (
    <PdfDocumentsGridPage
      routePath="/consent-management/proceduredocuments"
      bannerImage={standingorders}
      title="Procedure Documents"
    />
  );
}

export default ProcedureDocuments;
