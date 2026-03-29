import { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import DocumentCard from "./DocumentCard";
import { usePdfs, usePdfsByPrefix } from "./PdfDisplay";
import { loadMenu, findMenuItemByPath } from "@/utils/menuLoader";

type SidebarSection = {
  label: string;
  path: string;
  /** When true, this section aggregates all PDFs under the parent prefix */
  isAll?: boolean;
};

function formatUploadedAt(value?: string): string | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return undefined;
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

type PdfDocumentsWithSidebarProps = {
  baseRoutePath: string;
  bannerImage: string;
  title?: string;
};

const DOCUMENTS_PER_PAGE = 12;

export default function PdfDocumentsWithSidebar({
  baseRoutePath,
  bannerImage,
  title,
}: PdfDocumentsWithSidebarProps) {
  const [sections, setSections] = useState<SidebarSection[]>([]);
  const [activeSection, setActiveSection] = useState<SidebarSection | null>(
    null
  );
  const [resolvedTitle, setResolvedTitle] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Load menu and extract children sections
  useEffect(() => {
    let mounted = true;
    loadMenu()
      .then((menu) => {
        if (!mounted) return;
        const menuItem = findMenuItemByPath(menu, baseRoutePath);
        if (menuItem) {
          setResolvedTitle(menuItem.label);
          if (menuItem.children?.length) {
            const childSections = menuItem.children
              .filter((child) => child.path && child.hasPdf)
              // Skip any child whose path ends in /all — those are aggregation views, not upload targets
              .filter((child) => !child.path!.endsWith("/all"))
              .map((child) => ({
                label: child.label,
                path: child.path!,
              }));

            // Prepend an "All" entry that aggregates PDFs from all children
            const allSection: SidebarSection = {
              label: "All",
              path: baseRoutePath,
              isAll: true,
            };
            const sectionList = [allSection, ...childSections];

            setSections(sectionList);
            // Default to "All" (first entry)
            setActiveSection(sectionList[0]);
          }
        }
      })
      .catch(() => {
        if (!mounted) return;
        setResolvedTitle(null);
      });

    return () => {
      mounted = false;
    };
  }, [baseRoutePath]);

  // Fetch PDFs for active section
  // When "All" is selected, use prefix matching to aggregate all child PDFs
  const isAllMode = activeSection?.isAll ?? false;
  const activePath = activeSection?.path || baseRoutePath;

  // Both hooks are called unconditionally (React rules of hooks)
  // but only one will be used based on isAllMode
  const prefixResult = usePdfsByPrefix(
    isAllMode ? `${baseRoutePath}/` : "__disabled__"
  );
  const exactResult = usePdfs(isAllMode ? "__disabled__" : activePath);

  const pdfs = isAllMode ? prefixResult.pdfs : exactResult.pdfs;
  const isLoading = isAllMode ? prefixResult.isLoading : exactResult.isLoading;
  const error = isAllMode ? prefixResult.error : exactResult.error;

  const [searchQuery, setSearchQuery] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Reset pagination when section changes
  useEffect(() => {
    setCurrentPage(1);
    setSearchQuery("");
    setAppliedSearch("");
  }, [activeSection]);

  const documents = useMemo(() => {
    return (pdfs || []).map((pdf) => ({
      id: pdf.id,
      title: pdf.name || pdf.originalName,
      pdfUrl: pdf.azureUrl,
      description: pdf.description || undefined,
      fileSize: pdf.fileSize,
      date: formatUploadedAt(pdf.uploadedAt),
    }));
  }, [pdfs]);

  const filteredDocuments = useMemo(() => {
    const needle = appliedSearch.trim().toLowerCase();
    if (!needle) return documents;
    return documents.filter((doc) => {
      const hayTitle = doc.title.toLowerCase();
      const hayDesc = (doc.description || "").toLowerCase();
      return hayTitle.includes(needle) || hayDesc.includes(needle);
    });
  }, [appliedSearch, documents]);

  const totalPages = Math.ceil(filteredDocuments.length / DOCUMENTS_PER_PAGE);
  const startIndex = (currentPage - 1) * DOCUMENTS_PER_PAGE;
  const paginatedDocuments = filteredDocuments.slice(
    startIndex,
    startIndex + DOCUMENTS_PER_PAGE
  );

  const handleApplySearch = () => {
    setAppliedSearch(searchQuery);
    setCurrentPage(1);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setAppliedSearch("");
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getPageNumbers = (currentPage: number, totalPages: number) => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 3) {
      return [1, 2, 3, 4, "...", totalPages];
    }
    if (currentPage >= totalPages - 2) {
      return [
        1,
        "...",
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }
    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  };

  const handleSectionClick = (section: SidebarSection) => {
    setActiveSection(section);
    setIsSidebarOpen(false);
  };

  const showingFrom = filteredDocuments.length === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(
    startIndex + DOCUMENTS_PER_PAGE,
    filteredDocuments.length
  );

  const pageTitle = resolvedTitle || title || "Documents";

  return (
    <div className="font-family-helvetica">
      {/* Banner Section */}
      <section className="w-full flex justify-center bg-white px-4 md:px-0">
        <div className="w-full max-w-[1282px]">
          <div className="relative w-full h-[200px] md:h-[280px] rounded-b-[32px] md:rounded-b-[48px] overflow-hidden">
            <div
              className="absolute inset-0 z-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${bannerImage})` }}
            />
            <div
              className="absolute inset-0 z-10 bg-cover bg-center blur-sm scale-105"
              style={{
                backgroundImage: `url(${bannerImage})`,
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 0%, transparent 70%)",
                maskImage:
                  "linear-gradient(to bottom, black 0%, transparent 70%)",
              }}
            />
            <div className="absolute inset-0 z-20 bg-linear-to-b from-[#00A3FF]/30 via-[#00A3FF]/60 to-white" />

            <div className="relative z-30 flex flex-col items-center justify-center h-full text-center px-4 md:px-6 mt-[-10px] md:mt-[-30px]">
              <h1 className="text-[32px] md:text-[48px] font-bold text-[#000000] tracking-tight leading-tight md:leading-none mb-4 md:mb-8">
                {pageTitle}
              </h1>

              <div className="flex flex-col md:flex-row items-center gap-3 w-full max-w-[550px]">
                <div className="w-full md:w-[400px] h-[44px] md:h-[48px] bg-white/90 backdrop-blur-sm rounded-full border border-gray-200 shadow-[0_2px_12px_rgba(0,0,0,0.08)] flex items-center px-4 md:px-5 gap-3">
                  <svg
                    className="w-5 h-5 text-gray-400 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="11" cy="11" r="8" strokeWidth="2" />
                    <path
                      d="M21 21l-4.35-4.35"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search Document"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent text-[14px] md:text-[15px] text-gray-700 placeholder-gray-400 outline-none"
                  />
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto">
                  <button
                    onClick={handleApplySearch}
                    className="flex-1 md:flex-none h-[40px] md:h-[48px] px-6 bg-[#0085E2] text-white text-[13px] md:text-[14px] font-medium rounded-full hover:bg-[#0070C0] transition-colors cursor-pointer shadow-[0_2px_8px_rgba(0,133,226,0.3)] whitespace-nowrap"
                  >
                    Apply
                  </button>
                  <button
                    onClick={handleClearSearch}
                    className="flex-1 md:flex-none h-[40px] md:h-[48px] px-6 bg-[#0085E2] text-white text-[13px] md:text-[14px] font-medium rounded-full hover:bg-[#0070C0] transition-colors cursor-pointer shadow-[0_2px_8px_rgba(0,133,226,0.3)] whitespace-nowrap"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-10 bg-linear-to-t from-white to-transparent z-40" />
          </div>
        </div>
      </section>

      {/* Main Content with Sidebar */}
      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            {sections.length > 0 && (
              <div className="w-full lg:w-[280px] flex-shrink-0">
                {/* Mobile Toggle */}
                <div className="lg:hidden mb-4">
                  <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="w-full flex items-center justify-between px-6 py-4 bg-linear-to-r from-[#0085E2] to-[#00A3FF] text-white rounded-xl shadow-lg"
                  >
                    <span className="text-[15px] font-semibold">
                      {activeSection?.label || "Select Category"}
                    </span>
                    {isSidebarOpen ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {/* Sidebar Items */}
                <div
                  className={`lg:block ${isSidebarOpen ? "block" : "hidden"}`}
                >
                  <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-2 flex flex-col gap-1">
                    {sections.map((section) => {
                      const isActive = activeSection?.path === section.path;
                      return (
                        <button
                          key={section.path}
                          onClick={() => handleSectionClick(section)}
                          className={`w-full text-left px-4 py-3 rounded-lg cursor-pointer text-[14px] transition-all duration-200 flex items-center justify-between group
                            ${
                              isActive
                                ? "bg-blue-50 text-[#0085E2] font-semibold translate-x-1"
                                : "text-gray-600 hover:text-[#0085E2] hover:bg-gray-50 hover:translate-x-1"
                            }`}
                        >
                          {section.label}
                          {isActive && (
                            <ChevronRight className="w-4 h-4 text-[#0085E2]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Documents Grid */}
            <div className="flex-1">
              {isLoading ? (
                <div className="flex items-center justify-center py-16 text-gray-500">
                  <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
                  <span className="ml-2 text-sm">Loading documents...</span>
                </div>
              ) : error ? (
                <div className="py-10 text-center text-sm text-red-500">
                  Failed to load documents
                </div>
              ) : (
                <>
                  <div className="mb-6 flex items-center justify-between">
                    <div className="text-[14px] text-gray-500">
                      Showing {showingFrom}-{showingTo} of{" "}
                      {filteredDocuments.length} document
                      {filteredDocuments.length !== 1 ? "s" : ""}
                      {appliedSearch && (
                        <span>
                          {" "}
                          for "
                          <span className="font-medium text-gray-700">
                            {appliedSearch}
                          </span>
                          "
                        </span>
                      )}
                    </div>
                    {activeSection && (
                      <div className="hidden lg:block text-[14px] font-medium text-[#0085E2]">
                        {activeSection.label}
                      </div>
                    )}
                  </div>

                  {filteredDocuments.length === 0 ? (
                    appliedSearch ? (
                      <div className="flex flex-col items-center justify-center py-20 text-center">
                        <svg
                          className="w-16 h-16 text-gray-300 mb-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <circle cx="11" cy="11" r="8" strokeWidth="2" />
                          <path
                            d="M21 21l-4.35-4.35"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                        <h3 className="text-[20px] font-semibold text-gray-700 mb-2">
                          No Documents Found
                        </h3>
                        <p className="text-[14px] text-gray-500 max-w-[400px]">
                          No documents match your search for "
                          <span className="font-medium text-gray-700">
                            {appliedSearch}
                          </span>
                          ". Try a different search term or clear the search to
                          view all documents.
                        </p>
                        <button
                          onClick={handleClearSearch}
                          className="mt-6 px-6 py-2 bg-[#0085E2] text-white text-[14px] font-medium rounded-full hover:bg-[#0070C0] transition-colors cursor-pointer"
                        >
                          Clear Search
                        </button>
                      </div>
                    ) : (
                      <div className="py-16 text-center text-gray-500">
                        No documents available in this category.
                      </div>
                    )
                  ) : (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {paginatedDocuments.map((doc) => (
                          <div key={doc.id} className="w-full max-w-[400px]">
                            <DocumentCard document={doc} />
                          </div>
                        ))}
                      </div>

                      {totalPages > 1 && (
                        <div className="flex items-center justify-center gap-2 mt-12 pt-8 border-t border-gray-100">
                          <button
                            onClick={() =>
                              handlePageChange(Math.max(1, currentPage - 1))
                            }
                            disabled={currentPage === 1}
                            className={`w-10 h-10 flex items-center justify-center rounded-full border transition-colors cursor-pointer
                              ${
                                currentPage === 1
                                  ? "border-gray-200 text-gray-300 cursor-not-allowed"
                                  : "border-gray-300 text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2]"
                              }`}
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>

                          {getPageNumbers(currentPage, totalPages).map(
                            (page, index) => (
                              <button
                                key={index}
                                onClick={() =>
                                  typeof page === "number" &&
                                  handlePageChange(page)
                                }
                                disabled={typeof page !== "number"}
                                className={`w-10 h-10 flex items-center justify-center rounded-full text-[14px] font-medium transition-colors
                                  ${
                                    typeof page !== "number"
                                      ? "text-gray-400 cursor-default"
                                      : currentPage === page
                                        ? "bg-[#0085E2] text-white cursor-pointer"
                                        : "text-gray-600 hover:bg-gray-100 cursor-pointer"
                                  }`}
                              >
                                {page}
                              </button>
                            )
                          )}

                          <button
                            onClick={() =>
                              handlePageChange(
                                Math.min(totalPages, currentPage + 1)
                              )
                            }
                            disabled={currentPage === totalPages}
                            className={`w-10 h-10 flex items-center justify-center rounded-full border transition-colors cursor-pointer
                              ${
                                currentPage === totalPages
                                  ? "border-gray-200 text-gray-300 cursor-not-allowed"
                                  : "border-gray-300 text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2]"
                              }`}
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
