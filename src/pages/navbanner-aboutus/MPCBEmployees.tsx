import PdfDocumentsGridPage from "../../components/PdfDocumentsGridPage";

const bannerImage = "/assets/standingorders.svg";

export default function MPCBEmployees() {
  return (
    <PdfDocumentsGridPage
      routePath="/about/mpcbemployees"
      bannerImage={bannerImage}
      title="MPCB Employees"
    />
  );
}
