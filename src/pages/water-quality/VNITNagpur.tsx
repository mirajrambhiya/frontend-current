import { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import DocumentCard from '@/components/DocumentCard';
import PageBanner from '@/components/PageBanner';
import Sidebar from '@/components/Sidebar';
import { usePdfs } from '@/components/PdfDisplay';

// Reusable Paginated Section Component
const PaginatedSection = ({ title, documents }: { title?: string, documents: any[] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isViewAll, setIsViewAll] = useState(false);
  const ITEMS_PER_PAGE = 4;

  const totalPages = Math.ceil(documents.length / ITEMS_PER_PAGE);
  const currentDocuments = isViewAll
    ? documents
    : documents.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => setCurrentPage(page);
  const toggleViewAll = () => { setIsViewAll(!isViewAll); setCurrentPage(1); };

  const getPageNumbers = (curr: number, total: number) => {
    const pages: any[] = [];
    if (total <= 3) { for (let i = 1; i <= total; i++) pages.push(i); }
    else {
      if (curr <= 2) pages.push(1, 2, 3, '...', total);
      else if (curr >= total - 1) pages.push(1, '...', total - 2, total - 1, total);
      else pages.push(1, '...', curr - 1, curr, curr + 1, '...', total);
    }
    return pages;
  };

  return (
    <div className="mt-8">
      <div className={`flex items-center justify-between mb-8 pb-4 ${title ? 'border-b border-gray-100' : ''}`}>
        {title && (
          <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3">
            {title}
          </h3>
        )}
        {documents.length > ITEMS_PER_PAGE && (
          <button onClick={toggleViewAll} className="px-4 py-2 text-sm font-medium text-[#0085E2] bg-blue-50 hover:bg-[#0085E2] hover:text-white cursor-pointer rounded-full transition-all duration-300 ml-auto">
            {isViewAll ? "Show Less" : "View All"}
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {currentDocuments.map((doc) => (<DocumentCard key={doc.id} document={doc} wide={false} />))}
      </div>
      {!isViewAll && totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          {currentPage > 1 && (
            <button onClick={() => handlePageChange(Math.max(currentPage - 1, 1))} className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2] transition-colors cursor-pointer">
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
          {getPageNumbers(currentPage, totalPages).map((page, index) => (
            page === '...' ? (
              <span key={`ellipsis-${index}`} className="px-2 text-gray-400 text-sm">...</span>
            ) : (
              <button key={page} onClick={() => handlePageChange(page as number)}
                className={`w-8 h-8 flex items-center justify-center rounded-full text-[13px] font-medium transition-all duration-300 cursor-pointer
                                    ${currentPage === page ? 'bg-[#0085E2] text-white shadow-md shadow-blue-200 scale-110' : 'text-gray-600 hover:bg-gray-50'}`}>
                {page}
              </button>
            )
          ))}
          {currentPage < totalPages && (
            <button onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))} className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2] transition-colors cursor-pointer">
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

function VNITNagpur() {
  const { pdfs: cmsPdfs } = usePdfs('/environmental-quality/water-quality/vnit-nagpur');

  const documentsFallback = [
    { id: 'vnit1', title: "Reconnaissance Survey and Network Design", pdfUrl: "#" },
    { id: 'vnit2', title: "Collection and Preservation of Samples and Field Analysis", pdfUrl: "#" },
    { id: 'vnit3', title: "Water Quality Analysis Laboratory Methods / LSD-NEERI- Water Quality Analysis", pdfUrl: "#" },
    { id: 'vnit4', title: "VNIT PKL-Data Management", pdfUrl: "#" },
    { id: 'vnit5', title: "Quality Control for Sampling and Chemical Analysis", pdfUrl: "#" },
    { id: 'vnit6', title: "Water Quality Monitoring & Analysis (NWMP/SWMP) – An Overview", pdfUrl: "#" },
    { id: 'vnit7', title: "QAQC in Water Quality Monitoring & Analysis", pdfUrl: "#" }
  ];

  const documents = cmsPdfs.length > 0
    ? cmsPdfs.map(p => ({ id: p.id, title: p.name || p.originalName, pdfUrl: p.azureUrl, date: p.documentDate || p.uploadedAt }))
    : documentsFallback;

  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      <PageBanner title="Environmental Quality" />

      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            <Sidebar activeItem="Water Quality" />

            <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="rounded-[20px] md:rounded-[24px] p-5 md:p-8 min-h-[400px] border border-gray-100 shadow-sm bg-white relative">
                <h2 className="text-[20px] font-bold text-gray-900 mb-6 uppercase border-b border-gray-200 pb-4 leading-relaxed">
                  TRAINING PROGRAM ON QA/QC IN WATER QUALITY MONITORING AND ANALYSIS CONDUCTED BY VNIT, NAGPUR ON 21ST &amp; 22ND OCTOBER, 2010
                </h2>

                <PaginatedSection documents={documents} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default VNITNagpur;
