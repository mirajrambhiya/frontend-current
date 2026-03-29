import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import DocumentCard from "./DocumentCard";

const standingorders = "/assets/standingorders.svg";

// Data for Document Cards
const consentDocuments = [
  { id: 1, title: "M/s Bilt graphic paper Products", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Bilt%20graphic%20paper%20Products.pdf" },
  { id: 2, title: "M/s Finolex Industry Ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Finolex%20Industry%20Ltd.pdf" },
  { id: 3, title: "M/s Gopani Iron & Power(I)pvt Ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Gopani%20Iron%20&%20Power(I)pvt%20Ltd.pdf" },
  { id: 4, title: "M/s Grace Industries Ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Grace%20Industries%20Ltd.pdf" },
  { id: 5, title: "M/s B.S. Ispat Ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20B.S.%20Ispat%20Ltd.pdf" },
  { id: 6, title: "M/s Sidhabali Ispat Ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Sidhabali%20Ispat%20Ltd.pdf" },
  { id: 7, title: "M/s ACC Cement Ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20ACC%20Cement%20Ltd.pdf" },
  { id: 8, title: "M/s Suryalaxmi Cotton Mills Ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Suryalaxmi%20Cotton%20Mills%20Ltd.pdf" },
  { id: 9, title: "M/s JSW Energy Ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20JSW%20Energy%20Ltd.pdf" },
  { id: 10, title: "M/s Reliance Infrastructue Ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Reliance%20Infrastructue%20Ltd.pdf" },
  { id: 11, title: "M/s Tata power Co. Ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Tata%20power%20Co.%20Ltd.pdf" },
  { id: 12, title: "M/s Ratan India Power Ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Ratan%20India%20Power%20Ltd.pdf" },
  { id: 13, title: "M/s Indorama Synthetic (India) Pvt Ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Indorama%20Synthetic%20(India)%20Pvt%20Ltd.pdf" },
  { id: 14, title: "M/s Topworth Urja and Metal Ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Topworth%20Urja%20and%20Metal%20Ltd.pdf" },
  { id: 15, title: "M/s Vidarbha Industries Pvt Ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Vidarbha%20Industries%20Pvt%20Ltd.pdf" },
  { id: 16, title: "M/s Lanco Vidharbha thermal power station.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Lanco%20Vidharbha%20thermal%20power%20station.pdf" },
  { id: 17, title: "M/s Adani Power maharashtra Ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Adani%20Power%20maharashtra%20Ltd.pdf" },
  { id: 18, title: "M/s National thermal power station(NTPC).", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20National%20thermal%20power%20station(NTPC).pdf" },
  { id: 19, title: "M/s ultratech Cement Ltd", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20ultratech%20Cement%20Ltd.pdf" },
  { id: 20, title: "M/s Lloyds Metal & Energy ltd.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Lloyds%20Metal%20&%20Energy%20ltd.pdf" },
  { id: 21, title: "M/s Ambuja Cement ,Unit of maratha Cement Works.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Ambuja%20Cement%20,Unit%20of%20maratha%20Cement%20Works.pdf" },
  { id: 22, title: "M/s Gupta Energy Pvt Ltd .", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Gupta%20Energy%20Pvt%20Ltd.pdf" },
  { id: 23, title: "M/s Pruthvi Ferroalloys India Ltd .", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Pruthvi%20Ferroalloys%20India%20Ltd.pdf" },
  { id: 24, title: "M/s Manikgarh Cement (Unit-2) .", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Manikgarh%20Cement%20(Unit-2).pdf" },
  { id: 25, title: "M/s EMCO Energy Ltd .", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20EMCO%20Energy%20Ltd.pdf" },
  { id: 26, title: "M/s Sai Wardha power co-op Ltd .", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Sai%20Wardha%20power%20co-op%20Ltd.pdf" },
  { id: 27, title: "M/s Dhariwal infrastructure Ltd .", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Dhariwal%20infrastructure%20Ltd.pdf" },
  { id: 28, title: "M/s Chandrapur Super Thermal power Station,Maharashtra State Power Generation Co.Ltd,Unit 8 & 9,Urjanagar,Dist-Chandrapur.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Chandrapur%20Super%20Thermal%20power%20Station,Maharashtra%20State%20Power%20Generation%20Co.Ltd,Unit%208%20&%209,Urjanagar,Dist-Chandrapur.pdf" },
  { id: 29, title: "M/s Chandrapur Super Thermal power Station,Maharashtra State Power Generation Co.Ltd,Unit 3 to 7,Urjanagar,Dist-Chandrapur.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Chandrapur%20Super%20Thermal%20power%20Station,Maharashtra%20State%20Power%20Generation%20Co.Ltd,Unit%203%20to%207,Urjanagar,Dist-Chandrapur.pdf" },
  { id: 30, title: "M/s Maharashtra State Power Generation Co.Ltd Koradi Thermal power Station,,Unit 8,Tal- kamptee Dist-nagpur.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Maharashtra%20State%20Power%20Generation%20Co.Ltd%20Koradi%20Thermal%20power%20Station,,Unit%208,Tal-%20kamptee%20Dist-nagpur.pdf" },
  { id: 31, title: "M/s Maharashtra State Power Generation Co.Ltd Khaperkheda Thermal power Station,(500 MW x01 No),Unit No V", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Maharashtra%20State%20Power%20Generation%20Co.Ltd%20Khaperkheda%20Thermal%20power%20Station,(500%20MW%20x01%20No).Unit%20No%20V.pdf" },
  { id: 32, title: "M/s Maharashtra State Power Generation Co.Ltd Khaperkheda Thermal power Station,(210 MW x04 Nos),Unit No- I to IV", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Maharashtra%20State%20Power%20Generation%20Co.Ltd%20Khaperkheda%20Thermal%20power%20Station,(210%20MW%20x04%20Nos).Unit%20No-%20I%20to%20IV.pdf" },
  { id: 33, title: "M/s Maharashtra State Power Generation Co.Ltd Thermal power Station Parli(V),old unit-VII", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Maharashtra%20State%20Power%20Generation%20Co.Ltd%20Thermal%20power%20Station%20Parli(V),old%20unit-VII.pdf" },
  { id: 34, title: "M/s Maharashtra State Power Generation Co.Ltd Thermal power Station Parli(V),old unit-VI", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Maharashtra%20State%20Power%20Generation%20Co.Ltd%20Thermal%20power%20Station%20Parli(V),old%20unit-VI.pdf" },
  { id: 35, title: "M/s Maharashtra State Power Generation Co.Ltd Thermal power Station Parli(V),old unit-III-V", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Maharashtra%20State%20Power%20Generation%20Co.Ltd%20Thermal%20power%20Station%20Parli(V),old%20unit-III-V.pdf" },
  { id: 36, title: "M/s Maharashtra State Power Generation Co.Ltd Nashik Thermal power Station Ekalahre Village,Tal & Dist-Nashik", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Maharashtra%20State%20Power%20Generation%20Co.Ltd%20Nashik%20Thermal%20power%20Station%20Ekalahre%20Village,Tal%20&%20Dist-Nashik.pdf" },
  { id: 37, title: "M/s Maharashtra State Power Generation Co.Ltd Bhusawal Thermal power Station 2x210 MW (Unit 4 & 5) Deepnagar,Tal Bhusawal & Dist-jalgaon", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Maharashtra%20State%20Power%20Generation%20Co.Ltd%20Bhusawal%20Thermal%20power%20Station%202x210%20MW%20(Unit%204%20&%205)%20Deepnagar,Tal%20Bhusawal%20&%20Dist-jalgaon.pdf" },
  { id: 38, title: "M/s Maharashtra State Power Generation Co.Ltd Bhusawal Thermal power Station 2x210 MW (Unit 2 & 3) Deepnagar,Tal Bhusawal & Dist-jalgaon", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Maharashtra%20State%20Power%20Generation%20Co.Ltd%20Bhusawal%20Thermal%20power%20Station%202x210%20MW%20(Unit%202%20&%203)%20Deepnagar,Tal%20Bhusawal%20&%20Dist-jalgaon.pdf" },
  { id: 39, title: "M/s Maharashtra State Power Generation Co.Ltd, Paras Tal Balapur,Dist-Akola", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Maharashtra%20State%20Power%20Generation%20Co.Ltd,%20Paras%20Tal%20Balapur,Dist-Akola.pdf" },
  { id: 40, title: "M/s Sunflag Iron & Steel Co. ltd", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Sunflag%20Iron%20&%20Steel%20Co.%20ltd.pdf" },
  { id: 41, title: "M/s Ideal Energy Projects ltd", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20based%20Thermal%20Power%20Plants/M_s%20Ideal%20Energy%20Projects%20ltd.pdf" },
];

const ITEMS_PER_PAGE = 9; // 3 columns * 3 rows

function AmendedConsents() {
  const [currentPage, setCurrentPage] = useState(1);

  // Pagination Logic
  const totalPages = Math.ceil(consentDocuments.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedDocuments = consentDocuments.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Pagination Renderer (Reused logic)
  const getPageNumbers = (curr: number, total: number) => {
    const pages = [];
    if (total <= 3) {
      for (let i = 1; i <= total; i++) pages.push(i);
    } else {
      if (curr <= 2) pages.push(1, 2, 3, "...", total);
      else if (curr >= total - 1)
        pages.push(1, "...", total - 2, total - 1, total);
      else pages.push(1, "...", curr - 1, curr, curr + 1, "...", total);
    }
    return pages;
  };

  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      {/* Top Banner Section - RTI Style */}
      <section className="w-full flex justify-center bg-white">
        <div className="w-full max-w-[1282px] px-4">
          <div className="relative w-full h-[200px] md:h-[280px] rounded-t-[30px] md:rounded-t-[48px] overflow-hidden">
            <div
              className="absolute inset-0 z-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${standingorders})` }}
            />
            <div
              className="absolute inset-0 z-10 bg-cover bg-center blur-sm scale-105"
              style={{
                backgroundImage: `url(${standingorders})`,
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 0%, transparent 70%)",
                maskImage:
                  "linear-gradient(to bottom, black 0%, transparent 70%)",
              }}
            />
            <div className="absolute inset-0 z-20 bg-linear-to-b from-[#00A3FF]/30 via-[#00A3FF]/60 to-white" />

            <div className="relative z-30 flex flex-col items-center justify-center h-full text-center px-6 mt-[-30px]">
              <h1 className="text-[24px] md:text-[40px] font-bold text-[#000000] tracking-tight leading-tight mb-4 md:mb-8 drop-shadow-sm">
                Amended Consents of Coal based Thermal Power Plants
              </h1>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-10 bg-linear-to-t from-white to-transparent z-40" />
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          {/* Grid Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {paginatedDocuments.map((doc) => (
              <DocumentCard key={doc.id} document={doc} wide={false} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8 pt-6 border-t border-gray-100">
              {currentPage > 2 && (
                <button
                  onClick={() => handlePageChange(1)}
                  className="px-3 py-2 text-[13px] text-gray-600 hover:text-[#0085E2] transition-colors cursor-pointer"
                >
                  First
                </button>
              )}
              {currentPage > 1 && (
                <button
                  onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}
              {getPageNumbers(currentPage, totalPages).map((page, index) =>
                page === "..." ? (
                  <span
                    key={`ellipsis-${index}`}
                    className="px-2 text-gray-400"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page as number)}
                    className={`w-10 h-10 flex items-center justify-center rounded-full text-[14px] font-medium transition-colors cursor-pointer
                                            ${currentPage === page ? "bg-[#0085E2] text-white" : "text-gray-600 hover:bg-gray-100"}`}
                  >
                    {page}
                  </button>
                )
              )}
              {currentPage < totalPages && (
                <button
                  onClick={() =>
                    handlePageChange(Math.min(currentPage + 1, totalPages))
                  }
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
              {currentPage < totalPages - 1 && (
                <button
                  onClick={() => handlePageChange(totalPages)}
                  className="px-3 py-2 text-[13px] text-gray-600 hover:text-[#0085E2] transition-colors cursor-pointer"
                >
                  Last
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default AmendedConsents;
