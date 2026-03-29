import { useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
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

// Paginated grid section
const PaginatedSection = ({
  title,
  documents,
}: {
  title: string;
  documents: ReturnType<typeof pdfToDoc>[];
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isViewAll, setIsViewAll] = useState(false);
  const ITEMS_PER_PAGE = 4;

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

  if (documents.length === 0) {
    return (
      <div className="mt-8">
        <div className="mb-8 pb-4 border-b border-gray-100">
          <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3">
            {title}
          </h3>
        </div>
        <div className="flex flex-col items-center justify-center min-h-[200px] bg-gray-50 rounded-2xl border border-dashed border-gray-200">
          <p className="text-gray-500 text-sm">No documents available.</p>
        </div>
      </div>
    );
  }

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

export default function Inventory() {
  const years = Array.from({ length: 2021 - 2010 + 1 }, (_, i) => (2021 - i).toString());
  const [selectedYear, setSelectedYear] = useState<string>(years[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Single dynamic hook — re-fetches whenever selectedYear changes
  const { pdfs, isLoading } = usePdfs(
    `/waste-management/hazardous-waste/inventory-${selectedYear}`
  );

  const documents = pdfs.map(pdfToDoc);

  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      <PageBanner title="Waste Management" image={bannerImage} />

      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            <Sidebar activeItem="Hazardous Waste" />

            <div className="flex-1">
              <div className="rounded-[24px] p-8 min-h-[400px] border border-gray-100 shadow-sm bg-white relative">

                <div className="flex flex-col md:flex-row md:items-start justify-between mb-8 pb-4 border-b border-gray-100 gap-4">
                  <div className="flex flex-col gap-2">
                    <h2 className="text-[20px] font-bold text-gray-900 leading-snug">
                      Inventory
                    </h2>
                    <p className="text-[14px] text-gray-600">
                      Regionwise Inventory HW Generation in Maharashtra.
                    </p>
                  </div>

                  {/* Year selector dropdown */}
                  <div className="relative min-w-[200px]">
                    <div
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between cursor-pointer hover:border-[#0085E2] hover:bg-blue-50/50 transition-all duration-300"
                    >
                      <span className="text-[14px] font-medium text-gray-700">
                        Year:{" "}
                        <span className="text-[#0085E2] font-bold ml-1">{selectedYear}</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""
                          }`}
                      />
                    </div>

                    <div
                      className={`absolute top-full right-0 left-0 mt-2 bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden transition-all duration-300 origin-top z-50 ${isDropdownOpen
                          ? "max-h-[300px] opacity-100 py-2"
                          : "max-h-0 opacity-0 py-0"
                        }`}
                    >
                      <div className="overflow-y-auto max-h-[280px]">
                        {years.map((year) => (
                          <div
                            key={year}
                            onClick={() => {
                              setSelectedYear(year);
                              setIsDropdownOpen(false);
                            }}
                            className={`px-4 py-2 text-[14px] cursor-pointer transition-colors flex items-center justify-between ${selectedYear === year
                                ? "bg-blue-50 text-[#0085E2] font-semibold"
                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                              }`}
                          >
                            {year}
                            {selectedYear === year && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#0085E2]" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content area — all years use CMS documents */}
                {isLoading ? (
                  <div className="flex items-center justify-center min-h-[200px] text-gray-500">
                    <span className="text-sm">Loading...</span>
                  </div>
                ) : (
                  <PaginatedSection
                    title={`${selectedYear} Inventory Data`}
                    documents={documents}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
