import PdfDocumentsWithSidebar from "../../components/PdfDocumentsWithSidebar";

const standingorders = "/assets/standingorders.svg";

export default function ImportantStandingOrders() {
  return (
    <PdfDocumentsWithSidebar
      baseRoutePath="/standing-orders/importantstandingorders"
      bannerImage={standingorders}
      title="Important Standing Orders"
    />
  );
}
