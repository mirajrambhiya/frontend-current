import PdfDocumentsGridPage from "../../components/PdfDocumentsGridPage";

const standingorders = "/assets/standingorders.svg";

function PublicNotices() {
  return (
    <PdfDocumentsGridPage
      routePath="/notices/publicnotices"
      bannerImage={standingorders}
      title="Public Notices"
    />
  );
}

export default PublicNotices;
