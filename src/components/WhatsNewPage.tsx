import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";

const CMS_BACKEND_URL =
  import.meta.env.VITE_CMS_BACKEND_URL || "http://localhost:3001";

interface WhatsNewItem {
  id: string;
  title: string | null;
  text: string;
  isNew: boolean;
  link: string | null;
  category: string;
  createdAt: string;
}

const ITEMS_PER_PAGE = 10;

// Generate page numbers with ellipsis
function getPageNumbers(current: number, total: number): (number | string)[] {
  const pages: (number | string)[] = [];

  if (total <= 5) {
    for (let i = 1; i <= total; i++) {
      pages.push(i);
    }
  } else {
    pages.push(1);

    if (current > 3) {
      pages.push("...");
    }

    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);

    for (let i = start; i <= end; i++) {
      if (!pages.includes(i)) {
        pages.push(i);
      }
    }

    if (current < total - 2) {
      pages.push("...");
    }

    if (!pages.includes(total)) {
      pages.push(total);
    }
  }

  return pages;
}

function WhatsNewPage() {
  const [allItems, setAllItems] = useState<WhatsNewItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch(`${CMS_BACKEND_URL}/whats-new`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setAllItems(data.items ?? []);
      } catch {
        setError("Failed to load What's New items. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchItems();
  }, []);

  const filteredItems = appliedSearch
    ? allItems.filter(
        (item) =>
          (item.title ?? "")
            .toLowerCase()
            .includes(appliedSearch.toLowerCase()) ||
          item.text.toLowerCase().includes(appliedSearch.toLowerCase()) ||
          item.category.toLowerCase().includes(appliedSearch.toLowerCase())
      )
    : allItems;

  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filteredItems.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleApplySearch = () => {
    setAppliedSearch(searchQuery);
    setCurrentPage(1);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setAppliedSearch("");
    setCurrentPage(1);
  };

  return (
    <div className="font-family-helvetica">
      <PageBanner title="What's New" />

      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1100px] px-4">
          {/* Search Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 md:gap-4 mb-6 md:mb-8">
            <div className="flex-1 flex items-center gap-3 h-[48px] px-5 rounded-full border border-gray-300 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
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
                placeholder="Search by title, text or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleApplySearch()}
                className="flex-1 bg-transparent text-[15px] text-gray-700 placeholder-gray-400 outline-none w-full min-w-0"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleApplySearch}
                className="h-[48px] px-8 bg-white text-[#00A3FF] border-[#00A3FF] border-[1px] text-[14px] font-semibold rounded-xl hover:bg-[#00A3FF] hover:text-white transition-colors cursor-pointer shadow-sm flex-1 md:flex-none"
              >
                Apply
              </button>
              {appliedSearch && (
                <button
                  onClick={handleClearSearch}
                  className="h-[48px] px-6 bg-white text-[#00A3FF] border-[#00A3FF] border-[1px] text-[14px] font-medium rounded-xl hover:bg-[#00A3FF] hover:text-white transition-colors cursor-pointer flex-1 md:flex-none"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Results count */}
          {!isLoading && !error && (
            <div className="mb-4 text-[14px] text-gray-500">
              Showing {filteredItems.length === 0 ? 0 : startIndex + 1}–
              {Math.min(startIndex + ITEMS_PER_PAGE, filteredItems.length)} of{" "}
              {filteredItems.length} item
              {filteredItems.length !== 1 ? "s" : ""}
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
          )}

          {/* Content */}
          {isLoading ? (
            <div className="flex justify-center items-center py-24">
              <div className="w-10 h-10 border-4 border-[#00A3FF]/30 border-t-[#00A3FF] rounded-full animate-spin" />
            </div>
          ) : error ? (
            <div className="text-center py-16 text-red-500 text-[15px]">
              {error}
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-16 text-gray-400 text-[15px]">
              No items found.
            </div>
          ) : (
            <div className="space-y-4 mb-8">
              {paginatedItems.map((item) => (
                <div
                  key={item.id}
                  className="border border-gray-200 rounded-2xl p-5 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-shadow"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      {/* Title */}
                      <h3 className="text-[15px] font-semibold text-gray-900 leading-snug mb-1">
                        {item.title || item.text}
                      </h3>
                      {/* Description (show text only if title exists and differs) */}
                      {item.title && item.text && (
                        <p className="text-[13px] text-gray-500 leading-relaxed mb-2">
                          {item.text}
                        </p>
                      )}
                      {/* Badges and meta */}
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        {item.isNew && (
                          <span className="text-[11px] font-bold bg-red-100 text-red-600 px-2 py-0.5 rounded-[6px]">
                            New
                          </span>
                        )}
                        <span className="text-[11px] font-medium bg-blue-50 text-blue-600 px-2 py-0.5 rounded-[6px] capitalize">
                          {item.category}
                        </span>
                        <span className="text-[12px] text-gray-400">
                          {new Date(item.createdAt).toLocaleDateString(
                            "en-IN",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </span>
                      </div>
                    </div>
                    {/* Link button */}
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 self-start sm:self-center px-4 py-2 text-[13px] text-[#0085E2] border border-[#0085E2] rounded-[12px] hover:bg-[#0085E2] hover:text-white transition-colors duration-200 whitespace-nowrap"
                      >
                        View →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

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
                      ${
                        currentPage === page
                          ? "bg-[#0085E2] text-white"
                          : "text-gray-600 hover:bg-gray-100"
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

export default WhatsNewPage;
