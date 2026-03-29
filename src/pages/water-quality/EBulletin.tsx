import { useState } from 'react';
import { ChevronDown, FileText, Download } from 'lucide-react';
import PageBanner from '@/components/PageBanner';
import Sidebar from '@/components/Sidebar';
import { usePdfs, type PdfItem } from '@/components/PdfDisplay';

// Helper: find a CMS PDF matching a label
const findMatchingPdf = (pdfs: PdfItem[], label: string): PdfItem | undefined =>
  pdfs.find((p) => {
    const pdfName = (p.name || p.originalName || '').toLowerCase();
    return pdfName.includes(label.toLowerCase()) || label.toLowerCase().includes(pdfName);
  });

interface BulletinData {
  [key: string]: { month: string; pdfUrl: string }[];
}

const bulletinData: BulletinData = {
  "2026": [
    { month: "October 2026", pdfUrl: "#" },
    { month: "May 2026", pdfUrl: "#" }
  ],
  "2025": [
    { month: "December 2025", pdfUrl: "#" },
    { month: "November 2025", pdfUrl: "#" },
    { month: "October 2025", pdfUrl: "#" },
    { month: "September 2025", pdfUrl: "#" },
    { month: "August 2025", pdfUrl: "#" },
    { month: "July 2025", pdfUrl: "#" },
    { month: "June 2025", pdfUrl: "#" }
  ]
};

const bulletinYears = [
  "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"
].reverse();

function EBulletin() {
  const [expandedYear, setExpandedYear] = useState<string | null>(null);
  const { pdfs: cmsPdfs } = usePdfs('/environmental-quality/water-quality/ebulletin');

  const toggleYear = (year: string) => {
    if (expandedYear === year) {
      setExpandedYear(null);
    } else {
      setExpandedYear(year);
    }
  };

  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      <PageBanner title="Environmental Quality" />

      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            <Sidebar activeItem="Water Quality" />

            <div className="flex-1 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="rounded-[20px] md:rounded-[24px] p-4 md:p-8 min-h-[400px] border border-gray-100 shadow-sm bg-white relative">
                <h2 className="text-[20px] md:text-[24px] font-bold text-gray-900 mb-6 uppercase border-b border-gray-200 pb-4">
                  E Bulletin of Water Quality
                </h2>

                {/* Year Accordions */}
                <div className="flex flex-col border border-gray-200 rounded-lg overflow-hidden">
                  {bulletinYears.map((year) => {
                    const isOpen = expandedYear === year;
                    return (
                      <div key={year} className={`border-b border-gray-200 last:border-b-0`}>
                        <button
                          onClick={() => toggleYear(year)}
                          className="w-full flex items-center justify-between px-6 py-4 bg-gray-50/50 hover:bg-gray-100 transition-colors cursor-pointer text-left group"
                        >
                          <span className="text-[15px] font-bold text-gray-700 group-hover:text-[#0085E2] transition-colors">
                            E Bulletin of Water Quality {year}.
                          </span>
                          <ChevronDown className={`w-5 h-5 text-gray-500 group-hover:text-[#0085E2] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                        </button>

                        <div
                          className={`overflow-hidden transition-all duration-300 ease-in-out bg-white
                                                        ${isOpen ? 'max-h-[500px] opacity-100 border-t border-gray-100' : 'max-h-0 opacity-0'}`}
                        >
                          <div className="p-6 text-gray-600 text-[14px]">
                            {(() => {
                              const yearBulletins = bulletinData[year] || [];
                              // Filter CMS PDFs that match this year
                              const yearCmsPdfs = cmsPdfs.filter(p => {
                                const name = (p.name || p.originalName || '').toLowerCase();
                                return name.includes(year.toLowerCase());
                              });
                              const matchedPdfIds = new Set<string>();

                              if (yearBulletins.length === 0 && yearCmsPdfs.length === 0) {
                                return <div className="text-gray-400 italic">No bulletins available for this year.</div>;
                              }

                              return (
                                <div className="flex flex-col gap-3">
                                  {yearBulletins.map((bulletin, idx) => {
                                    const matchedPdf = findMatchingPdf(yearCmsPdfs, bulletin.month);
                                    if (matchedPdf) matchedPdfIds.add(matchedPdf.id);
                                    const pdfUrl = matchedPdf ? matchedPdf.azureUrl : bulletin.pdfUrl;
                                    return (
                                      <div key={idx} className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#0085E2] shrink-0"></span>
                                        <a
                                          href={pdfUrl !== '#' ? pdfUrl : undefined}
                                          target="_blank"
                                          rel="noreferrer"
                                          className={`flex-1 transition-colors ${pdfUrl !== '#' ? 'text-gray-700 hover:text-[#0085E2] hover:underline' : 'text-gray-400 cursor-default'}`}
                                        >
                                          {bulletin.month}
                                        </a>
                                        {pdfUrl !== '#' && <Download className="w-3.5 h-3.5 text-gray-400 hover:text-[#0085E2] shrink-0" />}
                                      </div>
                                    );
                                  })}
                                  {/* Append unmatched CMS PDFs for this year */}
                                  {yearCmsPdfs.filter(p => !matchedPdfIds.has(p.id)).map((pdf) => (
                                    <div key={`cms-${pdf.id}`} className="flex items-center gap-2">
                                      <FileText className="w-4 h-4 text-red-500 shrink-0" />
                                      <a
                                        href={pdf.azureUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex-1 text-gray-700 hover:text-[#0085E2] hover:underline transition-colors"
                                      >
                                        {pdf.name || pdf.originalName}
                                      </a>
                                      <Download className="w-3.5 h-3.5 text-gray-400 hover:text-[#0085E2] shrink-0" />
                                    </div>
                                  ))}
                                </div>
                              );
                            })()}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default EBulletin;
