import PdfDocumentsGridPage from "../../components/PdfDocumentsGridPage";

const standingorders = "/assets/standingorders.svg";

function IndustrialStatistics() {
  return (
    <PdfDocumentsGridPage
      routePath="/consent-management/industrialstatistics"
      bannerImage={standingorders}
      title="Industrial Statistics"
    />
  );
}

export default IndustrialStatistics;
