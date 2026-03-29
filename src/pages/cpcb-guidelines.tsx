import PdfDocumentsGridPage from "../components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export default function CPCBGuidelines() {
  return (
    <PdfDocumentsGridPage
      routePath="/cpcb-guidelines"
      bannerImage={bannerImage}
      title="CPCB Guidelines"
    />
  );
}
