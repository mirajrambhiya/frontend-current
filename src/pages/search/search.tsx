import { useState, useEffect } from "react";
import { useSearch, useNavigate } from "@tanstack/react-router";
import {
  Search,
  FileText,
  ChevronLeft,
  ChevronRight,
  Loader2,
  ExternalLink,
} from "lucide-react";
import PageBanner from "../../components/PageBanner";

interface PdfResult {
  id: string;
  name: string | null;
  originalName: string;
  azureUrl: string;
  routePath: string;
  description: string | null;
  department: string | null;
  documentDate: string | null;
  fileSize: string | null;
  uploadedAt: string;
}

interface SearchResponse {
  results: PdfResult[];
  query: string;
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

const CMS_BACKEND_URL =
  import.meta.env.VITE_CMS_BACKEND_URL || "http://localhost:3001";

function SearchResults() {
  const search = useSearch({ from: "/search" }) as { q?: string };
  const navigate = useNavigate();
  const [query, setQuery] = useState(search.q || "");
  const [results, setResults] = useState<PdfResult[]>([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 20,
    totalPages: 0,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchResults = async (searchQuery: string, page = 1) => {
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    setHasSearched(true);

    try {
      const res = await fetch(
        `${CMS_BACKEND_URL}/search?q=${encodeURIComponent(searchQuery.trim())}&page=${page}&limit=20`
      );
      if (res.ok) {
        const data: SearchResponse = await res.json();
        setResults(data.results);
        setPagination(data.pagination);
      }
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (search.q) {
      setQuery(search.q);
      fetchResults(search.q);
    }
  }, [search.q]);

  const handleSearch = () => {
    if (query.trim()) {
      navigate({
        to: "/search",
        search: { q: query.trim() },
      });
    }
  };

  const handlePageChange = (page: number) => {
    fetchResults(query, page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-family-helvetica pb-20">
      <PageBanner
        title="Search Documents"
        subTitle="Search through all PDF documents on the MPCB website"
      />

      <div className="w-full max-w-[1282px] mx-auto px-4 py-8">
        {/* Search Input Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                }}
                placeholder="Search for documents, PDFs, reports..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-[15px] transition-all"
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-8 py-3 bg-[#0085E2] text-white rounded-xl font-medium text-[15px] hover:bg-[#006cb8] transition-colors cursor-pointer"
            >
              Search
            </button>
          </div>
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            <span className="ml-3 text-gray-500 text-[16px]">Searching...</span>
          </div>
        ) : hasSearched ? (
          <>
            {/* Results Count */}
            <div className="mb-6">
              <p className="text-gray-600 text-[15px]">
                {pagination.total > 0 ? (
                  <>
                    Found{" "}
                    <span className="font-bold text-gray-900">
                      {pagination.total}
                    </span>{" "}
                    result{pagination.total !== 1 ? "s" : ""} for "
                    <span className="font-bold text-gray-900">{search.q}</span>"
                  </>
                ) : (
                  <>
                    No results found for "
                    <span className="font-bold text-gray-900">{search.q}</span>"
                  </>
                )}
              </p>
            </div>

            {/* Result Cards */}
            <div className="flex flex-col gap-4">
              {results.map((pdf) => (
                <div
                  key={pdf.id}
                  className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md hover:border-blue-100 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center shrink-0">
                      <FileText className="w-6 h-6 text-red-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[16px] font-bold text-gray-900 mb-1 line-clamp-2">
                        {pdf.name || pdf.originalName}
                      </h3>
                      {pdf.description && (
                        <p className="text-[14px] text-gray-500 mb-2 line-clamp-2">
                          {pdf.description}
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-3 text-[13px] text-gray-400">
                        {pdf.department && (
                          <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full font-medium">
                            {pdf.department}
                          </span>
                        )}
                        {pdf.documentDate && <span>{pdf.documentDate}</span>}
                        {pdf.fileSize && <span>{pdf.fileSize}</span>}
                        <span className="text-gray-300">{pdf.routePath}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={`https://docs.google.com/gview?url=${encodeURIComponent(pdf.azureUrl)}&embedded=true`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-[13px] font-medium hover:bg-blue-100 transition-colors flex items-center gap-1.5"
                      >
                        View
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={pdf.azureUrl}
                        download
                        className="px-4 py-2 bg-gray-50 text-gray-600 rounded-lg text-[13px] font-medium hover:bg-gray-100 transition-colors"
                      >
                        Download
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <button
                  onClick={() =>
                    handlePageChange(Math.max(pagination.page - 1, 1))
                  }
                  disabled={pagination.page === 1}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:border-blue-400 hover:text-blue-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from(
                  { length: Math.min(pagination.totalPages, 5) },
                  (_, i) => {
                    let page: number;
                    if (pagination.totalPages <= 5) {
                      page = i + 1;
                    } else if (pagination.page <= 3) {
                      page = i + 1;
                    } else if (pagination.page >= pagination.totalPages - 2) {
                      page = pagination.totalPages - 4 + i;
                    } else {
                      page = pagination.page - 2 + i;
                    }
                    return (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`w-9 h-9 flex items-center justify-center rounded-lg text-[14px] font-medium transition-colors cursor-pointer ${
                          pagination.page === page
                            ? "bg-[#0085E2] text-white"
                            : "border border-gray-200 text-gray-600 hover:border-blue-400 hover:text-blue-500"
                        }`}
                      >
                        {page}
                      </button>
                    );
                  }
                )}
                <button
                  onClick={() =>
                    handlePageChange(
                      Math.min(pagination.page + 1, pagination.totalPages)
                    )
                  }
                  disabled={pagination.page === pagination.totalPages}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:border-blue-400 hover:text-blue-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Search className="w-16 h-16 mb-4 opacity-30" />
            <p className="text-[18px] font-medium">
              Search for documents across the MPCB website
            </p>
            <p className="text-[14px] mt-2">
              Enter a search term above and press Enter or click Search
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchResults;
