import { useMemo, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

import DocumentCard from "./DocumentCard";
import { usePdfs, usePdfsByPrefix } from "./PdfDisplay";
import PageBanner from "./PageBanner";
import Sidebar from "./Sidebar";
import { loadMenu, findMenuLabelByPath } from "@/utils/menuLoader";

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

type PdfDocumentsWithNavSidebarProps = {
  routePath: string;
  bannerImage: string;
  bannerTitle: string;
  sidebarActiveItem: string;
  title?: string;
};

const DOCUMENTS_PER_PAGE = 12;

export default function PdfDocumentsWithNavSidebar({
  routePath,
  bannerImage,
  bannerTitle,
  sidebarActiveItem,
  title,
}: PdfDocumentsWithNavSidebarProps) {
  // Routes ending in /all should aggregate PDFs from all sibling routes
  const isAllRoute = routePath.endsWith("/all");
  const parentPrefix = isAllRoute
    ? routePath.replace(/\/all$/, "/")
    : routePath;

  // Both hooks run unconditionally (React rules of hooks) — only one result is used
  const prefixResult = usePdfsByPrefix(
    isAllRoute ? parentPrefix : "__disabled__"
  );
  const exactResult = usePdfs(isAllRoute ? "__disabled__" : routePath);

  const pdfs = isAllRoute ? prefixResult.pdfs : exactResult.pdfs;
  const isLoading = isAllRoute ? prefixResult.isLoading : exactResult.isLoading;
  const error = isAllRoute ? prefixResult.error : exactResult.error;

  const [resolvedTitle, setResolvedTitle] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    let mounted = true;
    loadMenu()
      .then((menu) => {
        if (!mounted) return;
        // For /all routes, resolve the parent's label
        const lookupPath = isAllRoute
          ? routePath.replace(/\/all$/, "")
          : routePath;
        const label = findMenuLabelByPath(menu, lookupPath);
        setResolvedTitle(label ? (isAllRoute ? `All ${label}` : label) : null);
      })
      .catch(() => {
        if (!mounted) return;
        setResolvedTitle(null);
      });

    return () => {
      mounted = false;
    };
  }, [routePath, isAllRoute]);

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

  const showingFrom = filteredDocuments.length === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(
    startIndex + DOCUMENTS_PER_PAGE,
    filteredDocuments.length
  );

  const pageTitle = resolvedTitle || title || "Documents";

  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      <PageBanner title={bannerTitle} image={bannerImage} />

      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar */}
            <Sidebar activeItem={sidebarActiveItem} />

            {/* Main Content Area */}
            <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="rounded-[24px] p-8 min-h-[400px] border border-gray-100 shadow-sm bg-white relative">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4 gap-4">
                  <h2 className="text-[24px] font-bold text-gray-900 uppercase">
                    {pageTitle}
                  </h2>

                  {/* Search */}
                  <div className="flex items-center gap-2">
                    <div className="h-[40px] bg-white rounded-full border border-gray-200 flex items-center px-4 gap-2">
                      <svg
                        className="w-4 h-4 text-gray-400 shrink-0"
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
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleApplySearch()
                        }
                        className="bg-transparent text-[14px] text-gray-700 placeholder-gray-400 outline-none w-[150px]"
                      />
                    </div>
                    <button
                      onClick={handleApplySearch}
                      className="h-[40px] px-4 bg-[#0085E2] text-white text-[13px] font-medium rounded-full hover:bg-[#0070C0] transition-colors cursor-pointer"
                    >
                      Search
                    </button>
                    {appliedSearch && (
                      <button
                        onClick={handleClearSearch}
                        className="h-[40px] px-4 bg-gray-100 text-gray-600 text-[13px] font-medium rounded-full hover:bg-gray-200 transition-colors cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                {/* Content */}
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
                    <div className="mb-6 text-[14px] text-gray-500">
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
                            ". Try a different search term.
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
                          No documents available.
                        </div>
                      )
                    ) : (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          {paginatedDocuments.map((doc) => (
                            <div key={doc.id} className="w-full">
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
        </div>
      </section>
    </div>
  );
}
