import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import DocumentCard from "./DocumentCard";

const standingorders = "/assets/standingorders.svg";

// Data for Document Cards for Coal Mines
const mineDocuments = [
  { id: 1, title: "Ballarpur Open Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Ballarpur%20Open%20Cast%20coal%20Mine.pdf" },
  { id: 2, title: "Gouri Deep Open Cast Coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Gouri%20Deep%20Open%20Cast%20Coal%20Mine.pdf" },
  { id: 3, title: "Gouri Open Cast Coal Mine(Exp.)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Gouri%20Open%20Cast%20Coal%20Mine(Exp.).pdf" },
  { id: 4, title: "Juna Kunada Open Cast Coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Juna%20Kunada%20Open%20Cast%20Coal%20Mine.pdf" },
  { id: 5, title: "Ms. Kolgaon Open Cast Coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Ms.%20Kolgaon%20Open%20Cast%20Coal%20Mine.pdf" },
  { id: 6, title: "Ms. Mungoli Open Cast Coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Ms.%20Mungoli%20Open%20Cast%20Coal%20Mine.pdf" },
  { id: 7, title: "Ms. Naigaon Open cast Coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Ms.%20Naigaon%20Open%20cast%20Coal%20Mine.pdf" },
  { id: 8, title: "Ms. Niljay Open Cast Coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Ms.%20Niljay%20Open%20Cast%20Coal%20Mine.pdf" },
  { id: 9, title: "Ms. Penganga Open cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Ms.%20Penganga%20Open%20cast%20coal%20Mine.pdf" },
  { id: 10, title: "Ms.Ballapur under Ground coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Ms.Ballapur%20under%20Ground%20coal%20Mine.pdf" },
  { id: 11, title: "Navin Kunda Open Cast Coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Navin%20Kunda%20Open%20Cast%20Coal%20Mine.pdf" },
  { id: 12, title: "New Majri Underground to Open Cast Coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/New%20Majri%20Underground%20to%20Open%20Cast%20Coal%20Mine.pdf" },
  { id: 13, title: "Pouni Open Cast Coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Pouni%20Open%20Cast%20Coal%20Mine.pdf" },
  { id: 14, title: "Sasti Open Cast Coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Sasti%20Open%20Cast%20Coal%20Mine.pdf" },
  { id: 15, title: "Bhatadi Open Castcoal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Bhatadi%20Open%20Castcoal%20Mine.pdf" },
  { id: 16, title: "Dhorwasa Open Castcoal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Dhorwasa%20Open%20Castcoal%20Mine.pdf" },
  { id: 17, title: "Durgapur Open Castcoal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Durgapur%20Open%20Castcoal%20Mine.pdf" },
  { id: 18, title: "Ghugus Open Castcoal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Ghugus%20Open%20Castcoal%20Mine.pdf" },
  { id: 19, title: "Hindustan Lalpeth Colliery I and II coalMine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Hindustan%20Lalpeth%20Colliery%20I%20and%20II%20coalMine.pdf" },
  { id: 20, title: "Hindustan Lalpeth Open Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Hindustan%20Lalpeth%20Open%20Cast%20coal%20Mine.pdf" },
  { id: 21, title: "Makardhokra II Open Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Makardhokra%20II%20Open%20Cast%20coal%20Mine.pdf" },
  { id: 22, title: "Mana Incline coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Mana%20Incline%20coal%20Mine.pdf" },
  { id: 23, title: "Nandgaon Incline coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Nandgaon%20Incline%20coal%20Mine.pdf" },
  { id: 24, title: "NewMajri II Open Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/NewMajri%20II%20Open%20Cast%20coal%20Mine.pdf" },
  { id: 25, title: "Padmapur Open Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Padmapur%20Open%20Cast%20coal%20Mine.pdf" },
  { id: 26, title: "Telwasa Open Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Telwasa%20Open%20Cast%20coal%20Mine.pdf" },
  { id: 27, title: "Umrer Open Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Umrer%20Open%20Cast%20coal%20Mine.pdf" },
  { id: 28, title: "Yekona II Open Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Yekona%20II%20Open%20Cast%20coal%20Mine.pdf" },
  { id: 29, title: "Bhanegaon Open Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Bhanegaon%20Open%20Cast%20coal%20Mine.pdf" },
  { id: 30, title: "Chanda Rayatwari Colliery Under Ground coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Chanda%20Rayatwari%20Colliery%20Under%20Ground%20coal%20Mine.pdf" },
  { id: 31, title: "Durgapur Rayatwari Colliery Under Ground coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Durgapur%20Rayatwari%20Colliery%20Under%20Ground%20coal%20Mine.pdf" },
  { id: 32, title: "Mahakali Colliery Under Ground coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Mahakali%20Colliery%20Under%20Ground%20coal%20Mine_1.pdf" },
  { id: 33, title: "B S IspatLtdCoalMine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/B%20S%20IspatLtdCoalMine.pdf" },
  { id: 34, title: "Ghonsa Open Cast Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Ghonsa%20Open%20Cast%20Mine.pdf" },
  { id: 35, title: "Karnataka Power Corporation Pvt Ltd Coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Karnataka%20Power%20Corporation%20Pvt%20Ltd%20Coal%20Mine.pdf" },
  { id: 36, title: "Kumbharkhani Under ground coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Kumbharkhani%20Under%20ground%20coal%20Mine.pdf" },
  { id: 37, title: "Pimpalgaon Open Cast Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Pimpalgaon%20Open%20Cast%20Mine.pdf" },
  { id: 38, title: "Rajur Underground Coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Rajur%20Underground%20Coal%20Mine.pdf" },
  { id: 39, title: "SunflagIron and Steel Co Pvt Ltd", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/SunflagIron%20and%20Steel%20Co%20Pvt%20Ltd.pdf" },
  { id: 40, title: "Top worth Urja and Metals Ltd Coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Top%20worth%20Urja%20and%20Metals%20Ltd%20Coal%20Mine.pdf" },
  { id: 41, title: "Ukni Open Cast Mine Coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Ukni%20Open%20Cast%20Mine%20Coal%20Mine.pdf" },
  { id: 42, title: "Adasa Uder Ground coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Adasa%20Uder%20Ground%20coal%20Mine.pdf" },
  { id: 43, title: "Gondegaon Open Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Gondegaon%20Open%20Cast%20coal%20Mine.pdf" },
  { id: 44, title: "Inder Open Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Inder%20Open%20Cast%20coal%20Mine.pdf" },
  { id: 45, title: "Junad Open Castl Mine Coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Junad%20Open%20Castl%20Mine%20Coal%20Mine.pdf" },
  { id: 46, title: "Kolar Pimpari Onen Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Kolar%20Pimpari%20Onen%20Cast%20coal%20Mine.pdf" },
  { id: 47, title: "Mahakali Colliery Under Ground coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Mahakali%20Colliery%20Under%20Ground%20coal%20Mine.pdf" },
  { id: 48, title: "Makardhokra I Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Makardhokra%20I%20Cast%20coal%20Mine.pdf" },
  { id: 49, title: "Murpar Under Ground coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Murpar%20Under%20Ground%20coal%20Mine.pdf" },
  { id: 50, title: "Patansaongi Uder Ground coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Patansaongi%20Uder%20Ground%20coal%20Mine.pdf" },
  { id: 51, title: "Pipla Under Ground Open Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Pipla%20Under%20Ground%20Open%20Cast%20coal%20Mine.pdf" },
  { id: 52, title: "Saoner Under Ground Open Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Saoner%20Under%20Ground%20Open%20Cast%20coal%20Mine.pdf" },
  { id: 53, title: "Silewara Under Ground Open Cast coal Mine", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Status/Amended%20Consents%20of%20Coal%20mines/Silewara%20Under%20Ground%20Open%20Cast%20coal%20Mine.pdf" },
];

const ITEMS_PER_PAGE = 9; // 3 columns * 3 rows

function AmendedConsentsMines() {
  const [currentPage, setCurrentPage] = useState(1);

  // Pagination Logic
  const totalPages = Math.ceil(mineDocuments.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedDocuments = mineDocuments.slice(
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
                Amended Consents of Coal mines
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

export default AmendedConsentsMines;
