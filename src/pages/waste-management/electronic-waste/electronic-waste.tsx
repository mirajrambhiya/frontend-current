import { useState } from 'react';
import PageBanner from '../../../components/PageBanner';
import Sidebar from '../../../components/Sidebar';
import DocumentCard from '../../../components/DocumentCard';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { usePdfs } from '../../../components/PdfDisplay';

// Reusable Paginated Section Component
const PaginatedSection = ({ title, documents }: { title?: string, documents: any[] }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [isViewAll, setIsViewAll] = useState(false);
    const ITEMS_PER_PAGE = 4; // 2 rows * 2 columns

    if (!documents || documents.length === 0) return null;

    const totalPages = Math.ceil(documents.length / ITEMS_PER_PAGE);

    // Determine which documents to show
    const currentDocuments = isViewAll
        ? documents
        : documents.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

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
            if (curr <= 2) pages.push(1, 2, 3, '...', total);
            else if (curr >= total - 1) pages.push(1, '...', total - 2, total - 1, total);
            else pages.push(1, '...', curr - 1, curr, curr + 1, '...', total);
        }
        return pages;
    };

    return (
        <div className="mb-12">
            {(title || documents.length > ITEMS_PER_PAGE) && (
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                    {title ? (
                        <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3">
                            {title}
                        </h3>
                    ) : <div />}
                    {documents.length > ITEMS_PER_PAGE && (
                        <button
                            onClick={toggleViewAll}
                            className="px-4 py-2 text-sm font-medium text-[#0085E2] bg-blue-50 hover:bg-[#0085E2] hover:text-white cursor-pointer rounded-full transition-all duration-300"
                        >
                            {isViewAll ? "Show Less" : "View All"}
                        </button>
                    )}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {currentDocuments.map((doc, idx) => {
                    const mappedDoc = {
                         id: doc.id || idx,
                         title: doc.name || doc.originalName,
                         pdfUrl: doc.azureUrl
                    };
                    return (
                        <DocumentCard
                            key={mappedDoc.id}
                            document={mappedDoc}
                            wide={false}
                        />
                    );
                })}
            </div>

            {/* Show pagination only if NOT in View All mode and total pages > 1 */}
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
                            <button
                                key={page}
                                onClick={() => handlePageChange(page as number)}
                                className={`w-8 h-8 flex items-center justify-center rounded-full text-[13px] font-medium transition-all duration-300 cursor-pointer
                                    ${currentPage === page
                                        ? 'bg-[#0085E2] text-white shadow-md shadow-blue-200 scale-110'
                                        : 'text-gray-600 hover:bg-gray-50'}`}
                            >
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

const ElectronicWaste = () => {
    const [isArchive, setIsArchive] = useState(false);

    // CMS Fetching
    const { pdfs: currentQuickLinkPdfs } = usePdfs("/waste-management/electronic-waste/quick-links");
    const { pdfs: currentAuthorizedLinkPdfs } = usePdfs("/waste-management/electronic-waste/authorized-links");
    const { pdfs: currentRelatedLinkPdfs } = usePdfs("/waste-management/electronic-waste/related-links");
    
    // Grids Data
    const { pdfs: rulesProceduresPdfs } = usePdfs("/waste-management/electronic-waste/rules");
    const { pdfs: authorizedFacilitiesPdfs } = usePdfs("/waste-management/electronic-waste/authorized-facilities");
    const { pdfs: relatedDocumentsPdfs } = usePdfs("/waste-management/electronic-waste/related-documents");
    const { pdfs: annualReportsPdfs } = usePdfs("/waste-management/electronic-waste/annual-reports");
    
    // Archive Data
    const { pdfs: archiveQuickLinkPdfs } = usePdfs("/waste-management/electronic-waste/archive/quick-links");
    const { pdfs: archiveRulesProceduresPdfs } = usePdfs("/waste-management/electronic-waste/archive/rules");
    const { pdfs: archiveAssessmentReportPdfs } = usePdfs("/waste-management/electronic-waste/archive/assessment");

    // Static Pre-defined application routes, as they redirect to actual pages not PDFs
    const staticQuickLinks = [
        { title: "National Hackathon on E-Waste Reduction", link: "https://mpcb.ecmpcb.in/eWaste/" },
        { title: "Registration of Recyclers/Reprocessors of Hazardous Waste and E-waste", link: "/waste-management/hazardous-waste/registration" },
        { title: "Circulars on E-Waste Management", link: "/waste-management/electronic-waste/circulars-ewaste" }
    ];

    const staticAuthorizedLinks = [
        { title: "Granted Authorization for E-Waste Manufacturer / Refurbisher / Dismantler / Recycler", link: "https://www.ecmpcb.in/ewasteOutwardRegistry" }
    ];

    const staticRelatedLinks = [
        { title: "EPR Authorization and EPR Plans for E-Waste Producers", link: "https://eprewaste.cpcb.gov.in/#/login" }
    ];

    const archiveStaticQuickLinks = [
        { title: "Minutes of meeting to discuss Management of Electronic Wastes held on 09/05/05 in the chamber of Member Secretary, MPCB, Mumbai.", link: "/waste-management/electronic-waste/minutes-meeting-09-05-05" },
        { title: "Minutes of E-waste Meeting held at MPCB on 22/09/2005", link: "/waste-management/electronic-waste/minutes-meeting-22-09-05" },
        { title: "Office Order for Formation of Expert Group on E-Waste management", link: "/waste-management/electronic-waste/office-order-formation-expert-group" }
    ];

    // Merge static routes with CMS-provided PDF links for the quick access lists
    const mapCmsPdfsToLinks = (pdfs: any[]) => {
        if (!pdfs) return [];
        return pdfs.map(pdf => ({
           title: pdf.name || pdf.originalName,
           link: pdf.azureUrl
        }));
    };

    const quickLinks = [...staticQuickLinks, ...mapCmsPdfsToLinks(currentQuickLinkPdfs)];
    const authorizedLinks = [...staticAuthorizedLinks, ...mapCmsPdfsToLinks(currentAuthorizedLinkPdfs)];
    const relatedLinks = [...staticRelatedLinks, ...mapCmsPdfsToLinks(currentRelatedLinkPdfs)];
    const archiveQuickLinks = [...archiveStaticQuickLinks, ...mapCmsPdfsToLinks(archiveQuickLinkPdfs)];

    return (
        <div className="font-family-helvetica min-h-screen bg-white">
            <PageBanner
                title="Waste Management"
            />

            <section className="w-full flex justify-center bg-white py-12">
                <div className="w-full max-w-[1282px] px-4">
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Sidebar */}
                        <Sidebar activeItem="Waste Management" />

                        {/* Content */}
                        <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="rounded-[24px] p-8 min-h-[400px] border border-gray-100 shadow-sm bg-white relative">
                                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4 gap-4">
                                    <h1 className="text-[24px] font-bold text-gray-900 uppercase">
                                        {isArchive ? "Archive: " : ""} ELECTRONIC WASTE
                                    </h1>
                                    <div className="flex items-center bg-gray-100 p-1 rounded-full shrink-0">
                                        <button
                                            onClick={() => setIsArchive(false)}
                                            className={`cursor-pointer px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${!isArchive ? 'bg-white text-[#0085E2] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                                        >
                                            Current
                                        </button>
                                        <button
                                            onClick={() => setIsArchive(true)}
                                            className={`cursor-pointer px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${isArchive ? 'bg-white text-[#0085E2] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                                        >
                                            Archive
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-8">
                                    {/* Custom Rules/Procedures Section */}
                                    <div className="mb-12">
                                        <div className="flex items-center gap-3 mb-6">
                                            <h2 className="text-[20px] font-bold text-gray-800 border-l-4 border-[#0085E2] pl-3">Rules/Procedures</h2>
                                        </div>

                                        {/* Quick Links (Current or Archive) */}
                                        <div className="mb-2 flex flex-col gap-3">
                                            {(isArchive ? archiveQuickLinks : quickLinks).map((item, index) => (
                                                <a
                                                    key={index}
                                                    href={item.link}
                                                    className="flex items-center gap-3 p-4 rounded-xl bg-blue-50/50 hover:bg-blue-50 border border-blue-100/50 hover:border-blue-200 transition-all duration-300 group"
                                                >
                                                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm text-[#0085E2] group-hover:scale-110 transition-transform flex-shrink-0">
                                                        <ChevronRight className="w-5 h-5" />
                                                    </div>
                                                    <span className="text-[15px] font-medium text-gray-700 group-hover:text-[#0085E2] transition-colors leading-relaxed">
                                                        {item.title}
                                                    </span>
                                                </a>
                                            ))}
                                        </div>

                                        {/* Document Cards with Pagination */}
                                        <PaginatedSection documents={isArchive ? archiveRulesProceduresPdfs : rulesProceduresPdfs} />
                                    </div>

                                    {/* Authorized Facilities Section - Show only if NOT archive */}
                                    {!isArchive && (
                                        <div className="mb-12">
                                            <div className="flex items-center gap-3 mb-6">
                                                <h2 className="text-[20px] font-bold text-gray-800 border-l-4 border-[#0085E2] pl-3">Authorized E-Waste Facilities in State</h2>
                                            </div>

                                            <div className="mb-2 flex flex-col gap-3">
                                                {authorizedLinks.map((item, index) => (
                                                    <a
                                                        key={index}
                                                        href={item.link}
                                                        className="flex items-center gap-3 p-4 rounded-xl bg-blue-50/50 hover:bg-blue-50 border border-blue-100/50 hover:border-blue-200 transition-all duration-300 group"
                                                    >
                                                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm text-[#0085E2] group-hover:scale-110 transition-transform">
                                                            <ChevronRight className="w-5 h-5" />
                                                        </div>
                                                        <span className="text-[15px] font-medium text-gray-700 group-hover:text-[#0085E2] transition-colors">
                                                            {item.title}
                                                        </span>
                                                    </a>
                                                ))}
                                            </div>

                                            <PaginatedSection documents={authorizedFacilitiesPdfs} />
                                        </div>
                                    )}

                                    {/* Related Documents Section - Show only if NOT archive */}
                                    {!isArchive && (
                                        <div className="mb-12">
                                            <div className="flex items-center gap-3 mb-6">
                                                <h2 className="text-[20px] font-bold text-gray-800 border-l-4 border-[#0085E2] pl-3">Related Documents</h2>
                                            </div>

                                            <div className="mb-2 flex flex-col gap-3">
                                                {relatedLinks.map((item, index) => (
                                                    <a
                                                        key={index}
                                                        href={item.link}
                                                        className="flex items-center gap-3 p-4 rounded-xl bg-blue-50/50 hover:bg-blue-50 border border-blue-100/50 hover:border-blue-200 transition-all duration-300 group"
                                                    >
                                                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm text-[#0085E2] group-hover:scale-110 transition-transform">
                                                            <ChevronRight className="w-5 h-5" />
                                                        </div>
                                                        <span className="text-[15px] font-medium text-gray-700 group-hover:text-[#0085E2] transition-colors">
                                                            {item.title}
                                                        </span>
                                                    </a>
                                                ))}
                                            </div>

                                            <PaginatedSection documents={relatedDocumentsPdfs} />
                                        </div>
                                    )}

                                    {/* Report on Assessment of Electronic Wastes Section - Show only if IS archive */}
                                    {isArchive && archiveAssessmentReportPdfs && archiveAssessmentReportPdfs.length > 0 && (
                                        <div className="mb-12">
                                            <div className="flex items-center gap-3 mb-6">
                                                <h2 className="text-[20px] font-bold text-gray-800 border-l-4 border-[#0085E2] pl-3">Report on Assessment of Electronic Wastes in Mumbai-Pune Area</h2>
                                            </div>
                                            <PaginatedSection documents={archiveAssessmentReportPdfs} />
                                        </div>
                                    )}

                                    {/* Web Portal Link Section - Only show in current view */}
                                    {!isArchive && (
                                        <div className="mb-12">
                                            <div className="flex items-center gap-3 mb-6">
                                                <h2 className="text-[20px] font-bold text-gray-800 border-l-4 border-[#0085E2] pl-3">Web Portal Link</h2>
                                            </div>
                                            <a
                                                href="https://eprewastecpcb.in/#"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-[#0085E2] hover:underline hover:text-blue-700 transition-colors text-[15px] font-medium block"
                                            >
                                                Applications for EPR Registrations under E-Waste Management Rules, 2022 shall be made online on the EPR portal
                                            </a>
                                        </div>
                                    )}

                                    {!isArchive && annualReportsPdfs && annualReportsPdfs.length > 0 && (
                                        <PaginatedSection title="E-waste Annual Report" documents={annualReportsPdfs} />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ElectronicWaste;
