import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ChevronDown, ChevronUp, ChevronRight, ChevronLeft } from "lucide-react";
import DocumentCard from "../../../components/DocumentCard";
import PageBanner from "../../../components/PageBanner";
import Sidebar from "../../../components/Sidebar";
import { usePdfs, type PdfItem } from "../../../components/PdfDisplay";

const bannerImage = "/assets/standingorders.svg";

const pdfToDoc = (pdf: PdfItem) => ({
  id: pdf.id.toString(),
  title: pdf.name || pdf.originalName || "Document",
  pdfUrl: pdf.azureUrl,
  description: pdf.description ?? undefined,
  fileSize: pdf.fileSize ?? undefined,
});

// Pure CMS accordion — items come entirely from usePdfs, no hardcoded labels
const DropdownSection = ({ title, routePath }: { title: string; routePath: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { pdfs } = usePdfs(routePath);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden mb-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between px-6 py-4 bg-gray-50/50 cursor-pointer hover:bg-gray-100/80 transition-colors"
      >
        <h4 className="text-[15px] font-semibold text-gray-800">{title}</h4>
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
          {pdfs.length > 0 ? (
            pdfs.map((pdf, idx) => (
              <a
                key={idx}
                href={pdf.azureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 text-[14px] text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg transition-colors border-b border-gray-50 last:border-0 flex items-center justify-between group"
              >
                <span className="flex-1 font-medium">{pdf.name || pdf.originalName}</span>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#0085E2] shrink-0" />
              </a>
            ))
          ) : (
            <div className="px-4 py-3 text-[14px] text-gray-400 italic">
              No documents available.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Paginated grid of DocumentCards
const PaginatedSection = ({
  title,
  documents,
}: {
  title: string;
  documents: ReturnType<typeof pdfToDoc>[];
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isViewAll, setIsViewAll] = useState(false);
  const ITEMS_PER_PAGE = 10;

  const totalPages = Math.ceil(documents.length / ITEMS_PER_PAGE);
  const currentDocuments = isViewAll
    ? documents
    : documents.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const toggleViewAll = () => {
    setIsViewAll(!isViewAll);
    setCurrentPage(1);
  };

  const getPageNumbers = (curr: number, total: number) => {
    const pages: (number | string)[] = [];
    if (total <= 3) {
      for (let i = 1; i <= total; i++) pages.push(i);
    } else {
      if (curr <= 2) pages.push(1, 2, 3, "...", total);
      else if (curr >= total - 1) pages.push(1, "...", total - 2, total - 1, total);
      else pages.push(1, "...", curr - 1, curr, curr + 1, "...", total);
    }
    return pages;
  };

  if (documents.length === 0) return null;

  return (
    <div className="mt-8">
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
        {currentDocuments.map((doc, idx) => (
          <DocumentCard key={idx} document={doc} wide={false} />
        ))}
      </div>
      {!isViewAll && totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          {currentPage > 1 && (
            <button
              onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
              className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
          {getPageNumbers(currentPage, totalPages).map((page, index) =>
            page === "..." ? (
              <span key={`ellipsis-${index}`} className="px-2 text-gray-400 text-sm">
                ...
              </span>
            ) : (
              <button
                key={page}
                onClick={() => setCurrentPage(page as number)}
                className={`w-8 h-8 flex items-center justify-center rounded-full text-[13px] font-medium transition-all duration-300 cursor-pointer ${currentPage === page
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
              onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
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

export default function HazardousWaste() {
  const navigate = useNavigate();
  const [isArchive, setIsArchive] = useState(false);

  // CURRENT view CMS hooks
  const { pdfs: rulesProceduresPdfs } = usePdfs("/waste-management/hazardous-waste/rules-procedures-docs");
  const { pdfs: authorizedReprocessorsPdfs } = usePdfs("/waste-management/hazardous-waste/authorized-reprocessors");
  const { pdfs: chwtsdfPdfs } = usePdfs("/waste-management/hazardous-waste/chwtsdf-docs");
  const { pdfs: contaminatedSitesPdfs } = usePdfs("/waste-management/hazardous-waste/contaminated-sites");

  // ARCHIVE view CMS hooks
  const { pdfs: archiveRulesPdfs } = usePdfs("/waste-management/hazardous-waste/archive-rules-docs");
  const { pdfs: archiveReprocessorsPdfs } = usePdfs("/waste-management/hazardous-waste/archive-authorized-reprocessors");
  const { pdfs: archiveCHWTSDFPdfs } = usePdfs("/waste-management/hazardous-waste/archive-chwtsdf-docs");

  // Static navigation/external links (legitimately hardcoded — they are URLs, not content)
  const rulesProceduresLinks = [
    {
      title: "Hazardous and Other Wastes (Management & Transboundary Movement) Rules, 2016 and Amendments thereto",
      url: "https://cpcb.nic.in/rules/",
      internal: false,
    },
    {
      title: "Registration of Recyclers/Reprocessors of Hazardous Waste",
      url: "/waste-management/hazardous-waste/registration",
      internal: true,
    },
    {
      title: "EPR Portal for Used Oil Management",
      url: "https://eprusedoil.cpcb.gov.in/",
      internal: false,
    },
    {
      title: "EPR Portal for Waste Tyre Management",
      url: "https://eprtyres.cpcb.gov.in/",
      internal: false,
    },
  ];

  const sopLinks = [
    {
      title: "SOPs for Hazardous Waste Under Rule 9",
      url: "https://cpcb.nic.in/sop-for-hw-specific/",
    },
    {
      title: "SOPs for General Application Processing of Hazardous Waste",
      url: "https://cpcb.nic.in/SOP-General-Application-Processing/",
    },
  ];

  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      <PageBanner title="Waste Management" image={bannerImage} />

      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            <Sidebar activeItem="Hazardous Waste" />

            <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="rounded-[24px] p-8 min-h-[400px] border border-gray-100 shadow-sm bg-white relative">
                {/* Header with Current / Archive toggle */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4 gap-4">
                  <h2 className="text-[24px] font-bold text-gray-900 uppercase">
                    {isArchive ? "Archive: HAZARDOUS WASTE" : "HAZARDOUS WASTE"}
                  </h2>
                  <div className="flex items-center bg-gray-100 p-1 rounded-full shrink-0">
                    <button
                      onClick={() => setIsArchive(false)}
                      className={`cursor-pointer px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${!isArchive
                          ? "bg-white text-[#0085E2] shadow-sm"
                          : "text-gray-500 hover:text-gray-700"
                        }`}
                    >
                      Current
                    </button>
                    <button
                      onClick={() => setIsArchive(true)}
                      className={`cursor-pointer px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${isArchive
                          ? "bg-white text-[#0085E2] shadow-sm"
                          : "text-gray-500 hover:text-gray-700"
                        }`}
                    >
                      Archive
                    </button>
                  </div>
                </div>

                {!isArchive ? (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">

                    {/* Section 1: Rules / Procedures */}
                    <div className="mb-12">
                      <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3 mb-6">
                        Rules/Procedures
                      </h3>

                      {/* Navigation / external links */}
                      <div className="flex flex-col gap-4 mb-8">
                        {rulesProceduresLinks.map((link, idx) => (
                          <div
                            key={idx}
                            onClick={() =>
                              link.internal
                                ? navigate({ to: link.url as "/" })
                                : window.open(link.url, "_blank")
                            }
                            className="text-[#0085E2] hover:underline cursor-pointer text-[15px] font-medium w-fit flex items-start gap-2"
                          >
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0085E2] shrink-0" />
                            {link.title}
                          </div>
                        ))}
                      </div>

                      {/* CMS document cards */}
                      {rulesProceduresPdfs.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {rulesProceduresPdfs.map((pdf, idx) => (
                            <DocumentCard key={idx} document={pdfToDoc(pdf)} wide={false} />
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Section 2: Authorized Re-Processors / Transporters */}
                    <PaginatedSection
                      title="Authorized Re-Processors / Transporters in State"
                      documents={authorizedReprocessorsPdfs.map(pdfToDoc)}
                    />

                    {/* Section 3: CHWTSDF in State */}
                    <div className="mt-12 mb-12">
                      <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3 mb-6">
                        CHWTSDF in State
                      </h3>

                      {/* CMS doc cards */}
                      {chwtsdfPdfs.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                          {chwtsdfPdfs.map((pdf, idx) => (
                            <DocumentCard key={idx} document={pdfToDoc(pdf)} wide={false} />
                          ))}
                        </div>
                      )}

                      {/* Annual Report accordion — pure CMS */}
                      <DropdownSection
                        title="Hazardous Waste Annual Report"
                        routePath="/waste-management/hazardous-waste/annual-report"
                      />

                      {/* Inventory nav link */}
                      <div
                        onClick={() =>
                          navigate({ to: "/waste-management/hazardous-waste/inventory" })
                        }
                        className="text-[#0085E2] hover:underline cursor-pointer text-[15px] font-medium w-fit flex items-start gap-2 mb-6 mt-4 pl-1"
                      >
                        Inventory : Regionwise Inventory HW Generation in Maharashtra.
                      </div>

                      {/* Achievements accordion — pure CMS */}
                      <DropdownSection
                        title="Achievements on HWM in Maharashtra"
                        routePath="/waste-management/hazardous-waste/achievements"
                      />
                    </div>

                    {/* Section 4: SOPs */}
                    <div className="mt-12 mb-12">
                      <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3 mb-6">
                        SOPs for Hazardous Waste
                      </h3>
                      <div className="flex flex-col gap-4">
                        {sopLinks.map((link, idx) => (
                          <div
                            key={idx}
                            onClick={() => window.open(link.url, "_blank")}
                            className="text-[#0085E2] hover:underline cursor-pointer text-[15px] font-medium w-fit flex items-start gap-2"
                          >
                            {link.title}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Section 5: Status of Contaminated Sites */}
                    {contaminatedSitesPdfs.length > 0 && (
                      <div className="mt-12 mb-12">
                        <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3 mb-6">
                          Status of contaminated sites in Maharashtra w.r.t. Hon&apos;ble NGT matter-804/2017
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {contaminatedSitesPdfs.map((pdf, idx) => (
                            <DocumentCard key={idx} document={pdfToDoc(pdf)} wide={false} />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">

                    {/* Archive Section 1: Rules / Procedures */}
                    <div className="mb-12">
                      <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3 mb-6">
                        Rules/Procedures
                      </h3>
                      {archiveRulesPdfs.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                          {archiveRulesPdfs.map((pdf, idx) => (
                            <DocumentCard key={idx} document={pdfToDoc(pdf)} wide={false} />
                          ))}
                        </div>
                      )}
                      <div
                        onClick={() =>
                          navigate({ to: "/waste-management/hazardous-waste/registration" })
                        }
                        className="text-[#0085E2] hover:underline cursor-pointer text-[15px] font-medium w-fit flex items-start gap-2 mb-6"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0085E2] shrink-0" />
                        Registration of Recyclers/Reprocessors of Hazardous Waste
                      </div>
                    </div>

                    {/* Archive Section 2: Authorized Re-Processors */}
                    <PaginatedSection
                      title="Authorized Re-Processors / Transporters in State"
                      documents={archiveReprocessorsPdfs.map(pdfToDoc)}
                    />

                    {/* Archive Section 3: CHWTSDF in State */}
                    <div className="mt-12 mb-12">
                      <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3 mb-6">
                        CHWTSDF in State
                      </h3>
                      {archiveCHWTSDFPdfs.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                          {archiveCHWTSDFPdfs.map((pdf, idx) => (
                            <DocumentCard key={idx} document={pdfToDoc(pdf)} wide={false} />
                          ))}
                        </div>
                      )}
                      {/* Archive Annual Report accordion — pure CMS */}
                      <DropdownSection
                        title="Hazardous Waste Annual Report"
                        routePath="/waste-management/hazardous-waste/archive-annual-report"
                      />
                    </div>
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
