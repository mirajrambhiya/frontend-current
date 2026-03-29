import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import DocumentCard from "../../components/DocumentCard";
import { usePdfs } from "../../components/PdfDisplay";

const standingorders = "/assets/standingorders.svg";
const CMS_BACKEND_URL =
  import.meta.env.VITE_CMS_BACKEND_URL || "http://localhost:3001";

interface Tender {
  id: string;
  title: string;
  slug: string;
  displayOrder: number;
  createdAt: string;
}

const SECTIONS_PER_PAGE = 8;

const FIXED_PDFS = [
  {
    id: "fixed-1",
    title: "E-Tender submission guidelines for bidders",
    pdfUrl:
      "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Notices/Tenders/E-Tender%20submission%20guidelines%20for%20bidders.pdf",
  },
  {
    id: "fixed-2",
    title: "Letter to DIT , GOM , about Black listing vendor",
    pdfUrl:
      "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Notices/Tenders/Letter%20to%20DIT%20,%20GOM%20,%20about%20Black%20listing%20vendor.pdf",
  },
];

function TenderSection({ tender }: { tender: Tender }) {
  const routePath = `/notices/tenders/${tender.slug}`;
  const { pdfs, isLoading } = usePdfs(routePath);

  const docs = pdfs.map((pdf) => ({
    id: pdf.id,
    title: pdf.name || pdf.originalName,
    pdfUrl: pdf.azureUrl,
    fileSize: pdf.fileSize,
  }));

  return (
    <div className="mb-10">
      <h2 className="text-[18px] font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">
        {tender.title}
      </h2>
      {isLoading ? (
        <div className="flex items-center gap-2 text-gray-400 py-4">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-sm">Loading...</span>
        </div>
      ) : docs.length === 0 ? (
        <p className="text-sm text-gray-400 py-4">No documents uploaded yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {docs.map((doc) => (
            <DocumentCard key={doc.id} document={doc} />
          ))}
        </div>
      )}
    </div>
  );
}

function getPageNumbers(currentPage: number, totalPages: number) {
  if (totalPages <= 5)
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  if (currentPage <= 3) return [1, 2, 3, 4, "...", totalPages];
  if (currentPage >= totalPages - 2)
    return [
      1,
      "...",
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ];
}

function Tenders() {
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetch(`${CMS_BACKEND_URL}/tenders`)
      .then((r) => r.json())
      .then((data) => setTenders(data.tenders || []))
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  const totalPages = Math.ceil(tenders.length / SECTIONS_PER_PAGE);
  const startIndex = (currentPage - 1) * SECTIONS_PER_PAGE;
  const paginated = tenders.slice(startIndex, startIndex + SECTIONS_PER_PAGE);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="font-family-helvetica">
      <section className="w-full flex justify-center bg-white px-4 md:px-0">
        <div className="w-full max-w-[1282px]">
          <div className="relative w-full h-[200px] md:h-[280px] rounded-b-[32px] md:rounded-b-[48px] overflow-hidden">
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
            <div className="relative z-30 flex flex-col items-center justify-center h-full text-center px-4 md:px-6 mt-[-10px] md:mt-[-30px]">
              <h1 className="text-[32px] md:text-[48px] font-bold text-[#000000] tracking-tight leading-tight md:leading-none">
                Tenders
              </h1>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-10 bg-linear-to-t from-white to-transparent z-40" />
          </div>
        </div>
      </section>

      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          {/* Fixed PDFs always at the top */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-10">
            {FIXED_PDFS.map((doc) => (
              <DocumentCard key={doc.id} document={doc} />
            ))}
          </div>

          {/* CMS tender sections with pagination */}
          {isLoading ? (
            <div className="flex items-center justify-center py-16 text-gray-500">
              <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
              <span className="ml-2 text-sm">Loading tenders...</span>
            </div>
          ) : tenders.length === 0 ? (
            <div className="py-16 text-center text-gray-500">
              No tenders available.
            </div>
          ) : (
            <>
              {paginated.map((tender) => (
                <TenderSection key={tender.id} tender={tender} />
              ))}

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12 pt-8 border-t border-gray-100">
                  <button
                    onClick={() =>
                      handlePageChange(Math.max(1, currentPage - 1))
                    }
                    disabled={currentPage === 1}
                    className={`w-10 h-10 flex items-center justify-center rounded-full border transition-colors cursor-pointer
                      ${currentPage === 1 ? "border-gray-200 text-gray-300 cursor-not-allowed" : "border-gray-300 text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2]"}`}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  {getPageNumbers(currentPage, totalPages).map(
                    (page, index) => (
                      <button
                        key={index}
                        onClick={() =>
                          typeof page === "number" && handlePageChange(page)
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
                      handlePageChange(Math.min(totalPages, currentPage + 1))
                    }
                    disabled={currentPage === totalPages}
                    className={`w-10 h-10 flex items-center justify-center rounded-full border transition-colors cursor-pointer
                      ${currentPage === totalPages ? "border-gray-200 text-gray-300 cursor-not-allowed" : "border-gray-300 text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2]"}`}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default Tenders;
