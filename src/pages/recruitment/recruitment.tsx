import PdfDocumentsWithSidebar from "../../components/PdfDocumentsWithSidebar";

const bannerImage = "/assets/standingorders.svg";

export default function Recruitment() {
  return (
    <PdfDocumentsWithSidebar
      baseRoutePath="/recruitment"
      bannerImage={bannerImage}
      title="Recruitment"
    />
  );
}
