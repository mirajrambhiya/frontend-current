import PdfDocumentsGridPage from "../../components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export default function EnvironmentPlanning() {
  return (
    <PdfDocumentsGridPage
      routePath="/other-links/environment-planning"
      bannerImage={bannerImage}
      title="Environment Planning"
    />
  );
}
