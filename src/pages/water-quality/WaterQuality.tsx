import React, { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ChevronLeft,
  FileText,
  Download,
} from "lucide-react";
import DocumentCard from "@/components/DocumentCard";
import waterquality from "/assets/waterquality.png";
import PageBanner from "@/components/PageBanner";
import Sidebar from "@/components/Sidebar";
import { usePdfs } from "@/components/PdfDisplay";

// Reusable Paginated Section Component
const PaginatedSection = ({
  title,
  documents,
  children,
}: {
  title: string;
  documents: any[];
  children?: React.ReactNode;
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isViewAll, setIsViewAll] = useState(false);
  const ITEMS_PER_PAGE = 4; // 2 rows * 2 columns

  const totalPages = Math.ceil(documents.length / ITEMS_PER_PAGE);

  // Determine which documents to show
  const currentDocuments = isViewAll
    ? documents
    : documents.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
      );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const toggleViewAll = () => {
    setIsViewAll(!isViewAll);
    setCurrentPage(1); // Reset to first page when toggling
  };

  const getPageNumbers = (curr: number, total: number) => {
    const pages: any[] = [];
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
    <div className="mt-12">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
        <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3">
          {title}
        </h3>
        {documents.length > ITEMS_PER_PAGE && (
          <button
            onClick={toggleViewAll}
            className="px-4 py-2 text-sm font-medium text-[#0085E2] bg-blue-50 hover:bg-[#0085E2] hover:text-white cursor-pointer rounded-full transition-all duration-300"
          >
            {isViewAll ? "Show Less" : "View All"}
          </button>
        )}
      </div>

      {children && <div className="mb-6">{children}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {currentDocuments.map((doc) => (
          <DocumentCard key={doc.id} document={doc} wide={false} />
        ))}
      </div>

      {/* Show pagination only if NOT in View All mode and total pages > 1 */}
      {!isViewAll && totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          {currentPage > 1 && (
            <button
              onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
              className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
          {getPageNumbers(currentPage, totalPages).map((page, index) =>
            page === "..." ? (
              <span
                key={`ellipsis-${index}`}
                className="px-2 text-gray-400 text-sm"
              >
                ...
              </span>
            ) : (
              <button
                key={page}
                onClick={() => handlePageChange(page as number)}
                className={`w-8 h-8 flex items-center justify-center rounded-full text-[13px] font-medium transition-all duration-300 cursor-pointer
                                    ${
                                      currentPage === page
                                        ? "bg-[#0085E2] text-white shadow-md shadow-blue-200 scale-110"
                                        : "text-gray-600 hover:bg-gray-50"
                                    }`}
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
              className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

// Helper to convert CMS PDFs to document format
const mapPdfsToDocuments = (pdfs: any[]) =>
  pdfs.map((p) => ({
    id: p.id,
    title: p.name || p.originalName,
    date: p.documentDate || p.uploadedAt,
    pdfUrl: p.azureUrl,
  }));

function WaterQuality() {
  const navigate = useNavigate();

  // CMS hooks for each section
  const { pdfs: monitoringPdfs } = usePdfs(
    "/environmental-quality/water-quality/monitoring-network"
  );
  const { pdfs: standardsPdfs } = usePdfs(
    "/environmental-quality/water-quality/standards-protocols"
  );
  const { pdfs: reportsPdfs } = usePdfs(
    "/environmental-quality/water-quality/reports"
  );
  const { pdfs: riverPdfs } = usePdfs(
    "/environmental-quality/water-quality/river-action-plans"
  );
  const { pdfs: wqrcPdfs } = usePdfs(
    "/environmental-quality/water-quality/wqrc"
  );
  const { pdfs: cpcbPdfs } = usePdfs(
    "/environmental-quality/water-quality/cpcb-guidelines"
  );
  const { pdfs: ganeshFestivalPdfs } = usePdfs(
    "/environmental-quality/water-quality/ganesh-festival"
  );

  const monitoringNetworkLinks = [
    {
      title: "Maps showing Environmental Monitoring Network of Maharashtra",
      url: "/environmental-quality/water-quality/maps",
    },
    {
      title: "E bulletin of Water Quality",
      url: "/environmental-quality/water-quality/e-bulletin",
    },
  ];

  const monitoringNetworkDocs = mapPdfsToDocuments(monitoringPdfs);
  const standardsProtocolsDocs = mapPdfsToDocuments(standardsPdfs);
  const reportsDocs = mapPdfsToDocuments(reportsPdfs);
  const riverActionPlansDocs = mapPdfsToDocuments(riverPdfs);
  const wqrcDocs = mapPdfsToDocuments(wqrcPdfs);
  const cpcbGuidelinesDocs = mapPdfsToDocuments(cpcbPdfs);

  // Water Quality Status - GEMS MINARS Project years (navigate to internal pages, not PDFs)
  const gemsMinarsYears = [
    "2002-2003",
    "2003-2004",
    "2004-2005",
    "2005-2006",
    "2006-2007",
  ];

  // Dropdown states
  const [gemsMinarsOpen, setGemsMinarsOpen] = useState(false);
  const [ganeshFestivalOpen, setGaneshFestivalOpen] = useState(false);

  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      {/* Top Banner Section - RTI Style (Reused) */}
      <PageBanner title="Environmental Quality" />

      {/* Main Content with Sidebar */}
      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Left Sidebar - Dropdown/Accordion Style */}
            <Sidebar activeItem="Water Quality" />

            {/* Right Content Area */}
            <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="rounded-[20px] md:rounded-[24px] p-5 md:p-8 min-h-[400px] border border-gray-100 shadow-sm bg-white relative">
                <h2 className="text-[20px] md:text-[24px] font-bold text-gray-900 mb-6 uppercase border-b border-gray-200 pb-4">
                  WATER QUALITY MONITORING NETWORK IN MAHARASHTRA
                </h2>

                <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  {/* Map Image Placeholder */}
                  <div className="w-full bg-blue-50 rounded-xl overflow-hidden border border-blue-100 flex items-center justify-center min-h-[250px] md:min-h-[400px]">
                    <div className="text-center p-8">
                      <img
                        src={waterquality}
                        alt="Maharashtra Water Quality Network"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Monitoring Network Section */}
                  <PaginatedSection
                    title="Monitoring Network"
                    documents={monitoringNetworkDocs}
                    key="monitoring"
                  >
                    <div className="flex flex-col gap-3">
                      {monitoringNetworkLinks.map((link, idx) => (
                        <div
                          key={idx}
                          onClick={() => window.open(link.url, "_blank")}
                          className="text-[#0085E2] hover:underline cursor-pointer text-[15px] font-medium w-fit"
                        >
                          {link.title}
                        </div>
                      ))}
                    </div>
                  </PaginatedSection>

                  {/* Standards & Protocols Section */}
                  <PaginatedSection
                    title="Standards & Protocols"
                    documents={standardsProtocolsDocs}
                  >
                    <div className="flex flex-col gap-3">
                      <div
                        onClick={() =>
                          navigate({
                            to: "/environmental-quality/water-quality/quality-standards",
                          })
                        }
                        className="text-[#0085E2] hover:underline cursor-pointer text-[15px] font-medium w-fit"
                      >
                        Water Quality standards for best designated usages
                      </div>
                    </div>
                  </PaginatedSection>

                  {/* Reports Section */}
                  <PaginatedSection title="Reports" documents={reportsDocs}>
                    <div className="flex flex-col gap-3">
                      <div
                        onClick={() =>
                          navigate({
                            to: "/environmental-quality/water-quality/vnit-nagpur",
                          })
                        }
                        className="text-[#0085E2] hover:underline cursor-pointer text-[15px] font-medium w-fit"
                      >
                        Training program on QA/QC in Water Quality Monitoring
                        and Analysis conducted by VNIT, Nagpur on 21st & 22nd
                        October, 2010
                      </div>
                      <div
                        onClick={() =>
                          navigate({
                            to: "/environmental-quality/water-quality/emc-training",
                          })
                        }
                        className="text-[#0085E2] hover:underline cursor-pointer text-[15px] font-medium w-fit"
                      >
                        EMC Training on Water Quality data analysis and
                        interpretation on 25th August, 2010
                      </div>
                      <div
                        onClick={() =>
                          navigate({ to: "/water-quality/nrcd-status" })
                        }
                        className="text-[#D97B1C] hover:underline cursor-pointer text-[15px] font-bold w-fit"
                      >
                        NRCD STP Projects Status - Dashboard
                      </div>
                    </div>
                  </PaginatedSection>

                  {/* Water Quality Status Section */}
                  <div className="mt-12">
                    <h2 className="text-[20px] md:text-[24px] font-bold text-gray-900 mb-6 uppercase border-b border-gray-200 pb-4">
                      Water Quality Status
                    </h2>

                    {/* Annual Water Quality Status Under GEMS MINARS Project */}
                    <div className="mb-6">
                      <h4 className="text-[16px] font-bold text-gray-800 mb-4">
                        Annual Water Quality Status Under GEMS MINARS Project
                      </h4>
                      <div className="border border-gray-200 rounded-xl overflow-hidden">
                        <button
                          onClick={() => setGemsMinarsOpen(!gemsMinarsOpen)}
                          className="w-full flex items-center justify-between px-5 py-4 bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                          <span className="text-[15px] text-gray-700 font-medium">
                            Select Year
                          </span>
                          {gemsMinarsOpen ? (
                            <ChevronUp className="w-5 h-5 text-gray-500" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-500" />
                          )}
                        </button>
                        <div
                          className={`overflow-hidden transition-all duration-300 ease-in-out ${gemsMinarsOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}`}
                        >
                          <div className="border-t border-gray-100 bg-gray-50">
                            {gemsMinarsYears.map((year) => (
                              <div
                                key={year}
                                onClick={() => {
                                  if (year === "2002-2003") {
                                    navigate({
                                      to: "/environmental-quality/water-quality/annual-water-quality-2002",
                                    });
                                  } else if (year === "2003-2004") {
                                    navigate({
                                      to: "/environmental-quality/water-quality/annual-water-quality-2003",
                                    });
                                  } else if (year === "2004-2005") {
                                    navigate({
                                      to: "/environmental-quality/water-quality/annual-water-quality-2004",
                                    });
                                  } else if (year === "2005-2006") {
                                    navigate({
                                      to: "/environmental-quality/water-quality/annual-water-quality-2005",
                                    });
                                  } else if (year === "2006-2007") {
                                    navigate({
                                      to: "/environmental-quality/water-quality/annual-water-quality-2006",
                                    });
                                  } else {
                                    window.open("#", "_blank");
                                  }
                                }}
                                className="px-5 py-3 hover:bg-blue-50 hover:text-[#0085E2] cursor-pointer transition-colors text-[14px] text-gray-600 border-b border-gray-100 last:border-b-0"
                              >
                                {year}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Water Quality Status during Ganesh Festival */}
                    <div className="mb-6">
                      <h4 className="text-[16px] font-bold text-gray-800 mb-4">
                        Water Quality Status during Ganesh Festival
                      </h4>
                      <div className="border border-gray-200 rounded-xl overflow-hidden">
                        <button
                          onClick={() =>
                            setGaneshFestivalOpen(!ganeshFestivalOpen)
                          }
                          className="w-full flex items-center justify-between px-5 py-4 bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                          <span className="text-[15px] text-gray-700 font-medium">
                            Select Year
                          </span>
                          {ganeshFestivalOpen ? (
                            <ChevronUp className="w-5 h-5 text-gray-500" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-500" />
                          )}
                        </button>
                        <div
                          className={`overflow-hidden transition-all duration-300 ease-in-out ${ganeshFestivalOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}
                        >
                          <div className="border-t border-gray-100 bg-gray-50">
                            {ganeshFestivalPdfs.length === 0 ? (
                              <p className="px-5 py-4 text-sm text-gray-400 italic">
                                No documents uploaded yet.
                              </p>
                            ) : (
                              ganeshFestivalPdfs.map((pdf) => (
                                <a
                                  key={pdf.id}
                                  href={pdf.azureUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-5 py-3 hover:bg-blue-50 hover:text-[#0085E2] cursor-pointer transition-colors text-[14px] text-gray-600 border-b border-gray-100 last:border-b-0 flex items-center justify-between group"
                                >
                                  <span className="flex items-center gap-2">
                                    <FileText className="w-4 h-4 text-red-500" />
                                    {pdf.name || pdf.originalName}
                                  </span>
                                  <Download className="w-4 h-4 text-gray-400 group-hover:text-[#0085E2]" />
                                </a>
                              ))
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Graph Representation Link */}
                    <div className="mt-6 text-[15px] font-medium">
                      Graph Representation of Water Quality Monitoring Stations
                    </div>
                  </div>

                  {/* River Action Plans Section */}
                  <div className="mt-12">
                    <h2 className="text-[20px] md:text-[24px] font-bold text-gray-900 mb-2 uppercase border-b border-gray-200 pb-4">
                      River Action Plans
                    </h2>
                    <p className="text-[15px] font-bold text-gray-800 mb-4 mt-4">
                      Panchganga River Pollution Related documents.
                    </p>
                  </div>
                  <PaginatedSection
                    title="Panchganga River & Bhima River Documents"
                    documents={riverActionPlansDocs}
                  >
                    <div className="flex flex-col gap-3 mb-4">
                      <div
                        onClick={() =>
                          navigate({
                            to: "/environmental-quality/water-quality/closure",
                          })
                        }
                        className="text-[#0085E2] hover:underline cursor-pointer text-[15px] font-medium w-fit"
                      >
                        Closure direction issued to Textile processing units
                        located at ichalkarnji and nearby area causing pollution
                        of Panchganga River
                      </div>
                    </div>
                  </PaginatedSection>

                  {/* Water Quality Review Committee Section */}
                  {wqrcDocs.length > 0 && (
                    <PaginatedSection
                      title="Water Quality Review Committee- Maharashtra State"
                      documents={wqrcDocs}
                    />
                  )}

                  {/* CPCB Guidelines Section */}
                  {cpcbGuidelinesDocs.length > 0 && (
                    <PaginatedSection
                      title="CPCB Guidelines"
                      documents={cpcbGuidelinesDocs}
                    />
                  )}

                  {/* Other Documents Section */}
                  <div className="mt-12">
                    <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3 mb-6 pb-4 border-b border-gray-100">
                      Other Documents
                    </h3>
                    <div
                      onClick={() =>
                        navigate({
                          to: "/environmental-quality/water-quality/list-of-industries",
                        })
                      }
                      className="text-[#0085E2] hover:underline cursor-pointer text-[15px] font-medium"
                    >
                      List of industries to whom Central Ground Water Board
                      (CGWB) NOC is required
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default WaterQuality;
