import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ChevronLeft,
  FileText,
  Download,
} from "lucide-react";
import maharashtramap from "/assets/maharashtramap.png";
import DocumentCard from "@/components/DocumentCard";
import PageBanner from "@/components/PageBanner";
import Sidebar from "@/components/Sidebar";
import { usePdfs, type PdfItem } from "@/components/PdfDisplay";

const standingorders = "/assets/standingorders.svg";

// Helper: find a CMS PDF matching an item label (case-insensitive substring)
const findMatchingPdf = (pdfs: PdfItem[], label: string): PdfItem | undefined =>
  pdfs.find((p) => {
    const pdfName = (p.name || p.originalName || "").toLowerCase();
    return (
      pdfName.includes(label.toLowerCase()) ||
      label.toLowerCase().includes(pdfName)
    );
  });

// Reusable Dropdown/Accordion Section — with optional CMS PDF integration
const DropdownSection = ({
  title,
  items,
  routePath,
}: {
  title: string;
  items: (string | { text: string; link: string })[];
  routePath?: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { pdfs } = usePdfs(routePath || "__none__");

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden mb-8 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between px-6 py-4 bg-gray-50/50 cursor-pointer hover:bg-gray-100/80 transition-colors"
      >
        <h4 className="text-[16px] font-bold text-gray-800">{title}</h4>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </div>
      <div
        className={`transition-all duration-300 ease-in-out ${isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="p-4 bg-white flex flex-col gap-2">
          {/* Show CMS PDFs directly if no hardcoded items */}
          {pdfs.length > 0 && items.length === 0 ? (
            pdfs.map((pdf) => (
              <a
                key={pdf.id}
                href={pdf.azureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 text-[14px] text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg cursor-pointer transition-colors border-b border-gray-50 last:border-0 flex items-center justify-between group block"
              >
                <span className="flex items-center gap-2 flex-1 font-medium">
                  <FileText className="w-4 h-4 text-red-500" />
                  {pdf.name || pdf.originalName}
                </span>
                <Download className="w-4 h-4 text-gray-400 group-hover:text-[#0085E2]" />
              </a>
            ))
          ) : (
            <>
              {(() => {
                const matchedPdfIds = new Set<string>();
                return (
                  <>
                    {items.map((item, idx) => {
                      if (typeof item === "string") {
                        const matchedPdf =
                          pdfs.length > 0
                            ? findMatchingPdf(pdfs, item)
                            : undefined;
                        if (matchedPdf) {
                          matchedPdfIds.add(matchedPdf.id);
                          return (
                            <a
                              key={idx}
                              href={matchedPdf.azureUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-4 py-3 text-[14px] text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg cursor-pointer transition-colors border-b border-gray-50 last:border-0 flex items-center justify-between group block"
                            >
                              <span className="flex items-center gap-2 flex-1 font-medium">
                                <FileText className="w-4 h-4 text-red-500" />
                                {item}
                              </span>
                              <Download className="w-4 h-4 text-gray-400 group-hover:text-[#0085E2]" />
                            </a>
                          );
                        }
                        return (
                          <div
                            key={idx}
                            className="px-4 py-3 text-[14px] text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg cursor-pointer transition-colors border-b border-gray-50 last:border-0 flex items-center justify-between group"
                          >
                            <span className="flex-1 font-medium">{item}</span>
                          </div>
                        );
                      } else {
                        return (
                          <a
                            key={idx}
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-3 text-[14px] text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg cursor-pointer transition-colors border-b border-gray-50 last:border-0 flex items-center justify-between group block"
                          >
                            <span className="flex-1 font-medium">
                              {item.text}
                            </span>
                            <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#0085E2]" />
                          </a>
                        );
                      }
                    })}
                    {/* Append any CMS PDFs that didn't match a hardcoded item */}
                    {pdfs
                      .filter((p) => !matchedPdfIds.has(p.id))
                      .map((pdf) => (
                        <a
                          key={`cms-${pdf.id}`}
                          href={pdf.azureUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-3 text-[14px] text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg cursor-pointer transition-colors border-b border-gray-50 last:border-0 flex items-center justify-between group block"
                        >
                          <span className="flex items-center gap-2 flex-1 font-medium">
                            <FileText className="w-4 h-4 text-red-500" />
                            {pdf.name || pdf.originalName}
                          </span>
                          <Download className="w-4 h-4 text-gray-400 group-hover:text-[#0085E2]" />
                        </a>
                      ))}
                  </>
                );
              })()}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// Reusable Paginated Section Component
const PaginatedSection = ({
  title,
  documents,
}: {
  title: string;
  documents: any[];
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

function AirQuality() {
  // CMS hooks for each section
  const { pdfs: relatedPdfs } = usePdfs(
    "/environmental-quality/air-quality/related-documents"
  );
  const { pdfs: ncapPdfs } = usePdfs(
    "/environmental-quality/air-quality/ncap-documents"
  );
  const { pdfs: emissionReportPdfs } = usePdfs(
    "/environmental-quality/air-quality/emission-inventory-reports"
  );
  const { pdfs: teriPdfs } = usePdfs(
    "/environmental-quality/air-quality/teri-reports"
  );
  const { pdfs: archivePdfs } = usePdfs(
    "/environmental-quality/air-quality/archive"
  );
  const { pdfs: archiveRelatedPdfs } = usePdfs(
    "/environmental-quality/air-quality/archive-related"
  );
  const { pdfs: archiveDataPdfs } = usePdfs(
    "/environmental-quality/air-quality/archive-data"
  );

  const relatedDocuments = mapPdfsToDocuments(relatedPdfs);
  const ncapDocuments = mapPdfsToDocuments(ncapPdfs);
  const emissionReports = mapPdfsToDocuments(emissionReportPdfs);
  const teriReports = mapPdfsToDocuments(teriPdfs);
  const archiveNetwork = mapPdfsToDocuments(archivePdfs);
  const archiveRelated = mapPdfsToDocuments(archiveRelatedPdfs);
  const archiveDataRelated = mapPdfsToDocuments(archiveDataPdfs);

  const archiveNetworkItems = [
    {
      text: "National Ambient Air Quality Monitoring Programme (NAMP)",
      link: "https://mpcb.ecmpcb.in/air%20quality/air_quality.php",
    },
    {
      text: "State Ambient Air Quality Monitoring Programme (SAMP)",
      link: "https://mpcb.ecmpcb.in/air%20quality/air_samp_01.php",
    },
    {
      text: "Continuous Ambient Air Quality Monitoring Stations (CAAQMS)",
      link: "https://mpcb.ecmpcb.in/air%20quality/air_caaqms_01.php",
    },
  ];

  const [isArchive, setIsArchive] = useState(false);

  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      {/* Top Banner Section - RTI Style (Reused) */}
      <PageBanner title="Environmental Quality" image={standingorders} />

      {/* Main Content with Sidebar */}
      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left Sidebar - Dropdown/Accordion Style */}
            <Sidebar activeItem="Air Quality" />

            {/* Right Content Area */}
            <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="rounded-[24px] md:p-8 p-4 min-h-[400px] border border-gray-100 shadow-sm bg-white relative">
                {/* Header & Toggle */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4 gap-4">
                  <h2 className="text-[20px] md:text-[24px] font-bold text-gray-900 uppercase">
                    {isArchive
                      ? "Archive: Ambient Air Quality Monitoring Network"
                      : "AMBIENT AIR QUALITY MONITORING NETWORK"}
                  </h2>

                  {/* Toggle Switch */}
                  <div className="flex items-center bg-gray-100 p-1 rounded-full shrink-0 w-fit">
                    <button
                      onClick={() => setIsArchive(false)}
                      className={`cursor-pointer px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 ${!isArchive ? "bg-white text-[#0085E2] shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                    >
                      Current
                    </button>
                    <button
                      onClick={() => setIsArchive(true)}
                      className={`cursor-pointer px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 ${isArchive ? "bg-white text-[#0085E2] shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                    >
                      Archive
                    </button>
                  </div>
                </div>

                {!isArchive ? (
                  <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Map Image Placeholder */}
                    <div className="w-full bg-blue-50 rounded-xl overflow-hidden border border-blue-100 flex items-center justify-center min-h-[400px]">
                      {/* Replace with actual map image */}
                      <div className="text-center p-8">
                        <img
                          src={maharashtramap}
                          alt="Maharashtra Air Quality Network"
                        />
                      </div>
                    </div>

                    {/* Air Quality Network List */}
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2 border-l-4 border-[#0085E2] pl-3">
                        Air Quality Network
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                          {
                            text: "Ambient Air Quality Monitoring stations in Maharashtra (NAMP)",
                            link: "#",
                            icon: "NAMP",
                          },
                          {
                            text: "Air Quality Network in Maharashtra",
                            link: "#",
                            icon: "MH",
                          },
                          {
                            text: "Report of Continuous Ambient Air Quality in Mahul Ambapadda area",
                            link: "https://www.ecmpcb.in/ocems/mahul",
                            icon: "RPT",
                          },
                          {
                            text: "National Air Quality Index (AQI)",
                            link: "https://aqinow.org/AQI_India",
                            icon: "AQI",
                          },
                          {
                            text: "State Air Quality Index (AQI)",
                            link: "https://airquality.cpcb.gov.in/AQI_India/",
                            icon: "AQI",
                          },
                        ].map((item, index) => (
                          <div
                            key={index}
                            onClick={() =>
                              item.link &&
                              item.link !== "#" &&
                              window.open(item.link, "_blank")
                            }
                            className={`group relative overflow-hidden bg-white p-5 rounded-2xl border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-blue-200
                                                            ${item.link !== "#" ? "cursor-pointer" : "opacity-80"}`}
                          >
                            <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                              <ChevronRight className="w-16 h-16 text-[#0085E2]" />
                            </div>

                            <div className="flex flex-col h-full justify-between gap-4">
                              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-[#0085E2] transition-colors duration-300">
                                <ChevronRight className="w-5 h-5 text-[#0085E2] group-hover:text-white transition-colors" />
                              </div>
                              <span className="text-[15px] font-semibold text-gray-700 leading-tight group-hover:text-[#0085E2] transition-colors">
                                {item.text}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* New Sections */}
                    {relatedDocuments.length > 0 && (
                      <PaginatedSection
                        title="Related Documents"
                        documents={relatedDocuments}
                      />
                    )}
                    <DropdownSection
                      title="Methods of Source & Ambient Air Quality Monitoring"
                      items={[]}
                      routePath="/environmental-quality/air-quality/methods-protocols"
                    />
                    {ncapDocuments.length > 0 && (
                      <PaginatedSection
                        title="National Clean Air Programme (NCAP)"
                        documents={ncapDocuments}
                      />
                    )}
                    <DropdownSection
                      title="Emission Inventory (EI) & Source Apportionment (SA) Study Reports"
                      items={[]}
                      routePath="/environmental-quality/air-quality/emission-study"
                    />

                    {/* Reports Section */}
                    {(emissionReports.length > 0 || teriReports.length > 0) && (
                      <div className="mt-12">
                        <h2 className="text-[24px] font-bold text-gray-900 mb-6 uppercase border-b border-gray-200 pb-4">
                          Reports
                        </h2>
                        {emissionReports.length > 0 && (
                          <PaginatedSection
                            title="Emission Inventory (EI) & Source Apportionment (SA) Study Reports"
                            documents={emissionReports}
                          />
                        )}
                        {teriReports.length > 0 && (
                          <PaginatedSection
                            title="TERI Air Quality Status Reports"
                            documents={teriReports}
                          />
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="mt-12">
                      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                        <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3">
                          Air Quality Network
                        </h3>
                      </div>
                      <DropdownSection
                        title="Ambient Air Quality Monitoring Network of Maharashtra"
                        items={archiveNetworkItems}
                      />
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        {archiveNetwork.map((doc) => (
                          <DocumentCard
                            key={doc.id}
                            document={doc}
                            wide={false}
                          />
                        ))}
                      </div>
                      <div className="flex flex-col gap-3 mt-4 px-2">
                        <Link
                          to="/environmental-quality/air-quality/strengthening"
                          className="text-gray-600 hover:text-[#0085E2] font-medium flex items-center gap-2 group transition-colors"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-[#0085E2] group-hover:scale-125 transition-transform" />
                          Strengthening of Ambient Air Quality Monitoring
                        </Link>
                        <Link
                          to="/environmental-quality/air-quality/compliance"
                          className="text-[14px] font-medium text-[#0085E2] hover:text-[#006bb3] hover:underline transition-colors flex items-center gap-2 group"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0085E2] group-hover:bg-[#006bb3]"></span>
                          Compliance Report Of Industries Using Petcoke
                        </Link>
                      </div>
                    </div>
                    {archiveRelated.length > 0 && (
                      <PaginatedSection
                        title="Related Documents"
                        documents={archiveRelated}
                      />
                    )}
                    {archiveDataRelated.length > 0 && (
                      <PaginatedSection
                        title="Air Quality Data Related Documents"
                        documents={archiveDataRelated}
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AirQuality;
