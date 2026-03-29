import { useState } from 'react';
import { ChevronDown, ChevronUp, FileText, Download } from 'lucide-react';

import DocumentCard from '@/components/DocumentCard';

import PageBanner from '@/components/PageBanner';
import Sidebar from '@/components/Sidebar';
import { usePdfs, type PdfItem } from '@/components/PdfDisplay';

// Helper: find a CMS PDF matching an item label (case-insensitive substring)
const findMatchingPdf = (pdfs: PdfItem[], label: string): PdfItem | undefined =>
  pdfs.find((p) => {
    const pdfName = (p.name || p.originalName || '').toLowerCase();
    return pdfName.includes(label.toLowerCase()) || label.toLowerCase().includes(pdfName);
  });




// Reusable Dropdown Section — fully CMS-driven when items=[]
const DropdownSection = ({ title, items, routePath }: { title: string, items: string[], routePath?: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { pdfs } = usePdfs(routePath || '__none__');

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden mb-4 transition-all duration-300 hover:shadow-md">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between px-4 md:px-6 py-4 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors tap-highlight-transparent"
      >
        <h4 className="text-[14px] md:text-[15px] font-semibold text-gray-800 leading-snug pr-4">{title}</h4>
        {isOpen ? <ChevronUp className="w-5 h-5 text-gray-500 shrink-0" /> : <ChevronDown className="w-5 h-5 text-gray-500 shrink-0" />}
      </div>
      <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-4 bg-white grid grid-cols-1 md:grid-cols-2 gap-2">
          {(() => {
            const matchedPdfIds = new Set<string>();
            return (
              <>
                {items.map((item, idx) => {
                  const matchedPdf = pdfs.length > 0 ? findMatchingPdf(pdfs, item) : undefined;
                  if (matchedPdf) {
                    matchedPdfIds.add(matchedPdf.id);
                    return (
                      <a
                        key={idx}
                        href={matchedPdf.azureUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-3 md:py-2 text-[13px] md:text-sm text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg cursor-pointer transition-colors flex items-center gap-2 active:bg-blue-50 group"
                      >
                        <FileText className="w-4 h-4 text-red-500 shrink-0" />
                        <span className="flex-1">{item}</span>
                        <Download className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#0085E2] shrink-0" />
                      </a>
                    );
                  }
                  return (
                    <div key={idx} className="px-4 py-3 md:py-2 text-[13px] md:text-sm text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg cursor-pointer transition-colors flex items-center gap-2 active:bg-blue-50">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-300 shrink-0"></span>
                      {item}
                    </div>
                  );
                })}
                {/* All CMS PDFs not matched to a hardcoded item — when items=[], this renders ALL pdfs */}
                {pdfs.filter(p => !matchedPdfIds.has(p.id)).map((pdf) => (
                  <a
                    key={`cms-${pdf.id}`}
                    href={pdf.azureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 md:py-2 text-[13px] md:text-sm text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg cursor-pointer transition-colors flex items-center gap-2 active:bg-blue-50 group"
                  >
                    <FileText className="w-4 h-4 text-red-500 shrink-0" />
                    <span className="flex-1">{pdf.name || pdf.originalName}</span>
                    <Download className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#0085E2] shrink-0" />
                  </a>
                ))}
              </>
            );
          })()}
        </div>
      </div>
    </div>
  );
};

// Helper to convert CMS PDFs to document format
const mapPdfsToDocuments = (pdfs: any[]) =>
  pdfs.map((p) => ({
    id: p.id,
    title: p.name || p.originalName,
    date: p.documentDate || p.uploadedAt,
    pdfUrl: p.azureUrl,
  }));

function NoisePollution() {
  const [isArchive, setIsArchive] = useState(false);

  // CMS hooks for all sections
  const { pdfs: rulesPdfs } = usePdfs('/environmental-quality/noise-pollution/rules-regulations');
  const { pdfs: monitoringDocPdfs } = usePdfs('/environmental-quality/noise-pollution/monitoring');
  const { pdfs: diwaliDocPdfs } = usePdfs('/environmental-quality/noise-pollution/diwali-docs');
  const { pdfs: awarenessPdfs } = usePdfs('/environmental-quality/noise-pollution/awareness');
  const { pdfs: archiveRulesPdfs } = usePdfs('/environmental-quality/noise-pollution/archive-rules');
  const { pdfs: archiveGaneshDocsPdfs } = usePdfs('/environmental-quality/noise-pollution/archive-ganesh-docs');
  const { pdfs: archiveDiwaliDocsPdfs } = usePdfs('/environmental-quality/noise-pollution/archive-diwali-docs');

  const rulesDocs = mapPdfsToDocuments(rulesPdfs);
  const monitoringDocs = mapPdfsToDocuments(monitoringDocPdfs);
  const diwaliDocs = mapPdfsToDocuments(diwaliDocPdfs);
  const awarenessDocs = mapPdfsToDocuments(awarenessPdfs);
  const archiveRulesDocs = mapPdfsToDocuments(archiveRulesPdfs);
  const archiveGaneshDocs = mapPdfsToDocuments(archiveGaneshDocsPdfs);
  const archiveDiwaliDocs = mapPdfsToDocuments(archiveDiwaliDocsPdfs);

  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      {/* Top Banner Section */}
      <PageBanner title="Environmental Quality" />

      {/* Main Content with Sidebar */}
      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left Sidebar */}
            <Sidebar activeItem="Noise Pollution" />

            {/* Right Content Area */}
            <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="rounded-[20px] md:rounded-[24px] p-5 md:p-8 min-h-[400px] border border-gray-100 shadow-sm bg-white">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 border-b border-gray-200 pb-4 gap-4">
                  <h2 className="text-[20px] md:text-[24px] font-bold text-gray-900 uppercase tracking-tight">
                    {isArchive ? "Noise Pollution- Archives" : "Noise Pollution"}
                  </h2>

                  {/* Toggle Switch */}
                  <div className="flex items-center bg-gray-100 p-1 rounded-full shrink-0 self-start md:self-auto">
                    <button
                      onClick={() => setIsArchive(false)}
                      className={`cursor-pointer px-5 md:px-6 py-2 rounded-full text-[13px] md:text-sm font-semibold transition-all duration-300 ${!isArchive ? 'bg-white text-[#0085E2] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                      Current
                    </button>
                    <button
                      onClick={() => setIsArchive(true)}
                      className={`cursor-pointer px-5 md:px-6 py-2 rounded-full text-[13px] md:text-sm font-semibold transition-all duration-300 ${isArchive ? 'bg-white text-[#0085E2] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                      Archive
                    </button>
                  </div>
                </div>

                {/* Content Switch based on Archive Toggle */}
                {!isArchive ? (
                  // Current View Content
                  <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Rules/Regulations */}
                    {rulesDocs.length > 0 && (
                      <div>
                        <h3 className="text-[18px] md:text-[20px] font-bold text-gray-800 mb-4 md:mb-6 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3">
                          Rules/Regulations
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {rulesDocs.map((doc, idx) => (
                            <DocumentCard key={idx} document={doc} />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Reports-Noise Level During Ganesh Festival */}
                    <div>
                      <h3 className="text-[18px] md:text-[20px] font-bold text-gray-800 mb-4 md:mb-6 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3">
                        Reports-Noise Level During Ganesh Festival
                      </h3>
                      <DropdownSection
                        title="Monitoring of Noise Pollution during Ganesh Festival"
                        items={[]}
                        routePath="/environmental-quality/noise-pollution/ganesh-festival"
                      />
                    </div>

                    {/* Noise Monitoring */}
                    <div>
                      <h3 className="text-[18px] md:text-[20px] font-bold text-gray-800 mb-4 md:mb-6 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3">
                        Noise Monitoring
                      </h3>
                      <DropdownSection
                        title="Noise Monitoring in Metropolitan Cities"
                        items={[]}
                        routePath="/environmental-quality/noise-pollution/metro-cities"
                      />
                      {monitoringDocs.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                          {monitoringDocs.map((doc, idx) => (
                            <DocumentCard key={idx} document={doc} />
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Awareness & Related Information */}
                    <div>
                      <h3 className="text-[18px] md:text-[20px] font-bold text-gray-800 mb-4 md:mb-6 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3">
                        Awareness & Related Information
                      </h3>
                      {awarenessDocs.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {awarenessDocs.map((doc, idx) => (
                            <DocumentCard key={idx} document={doc} />
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-400 italic">No documents uploaded yet.</p>
                      )}
                    </div>

                    {/* Reports Noise Level-During Diwali festival */}
                    <div>
                      <h3 className="text-[18px] md:text-[20px] font-bold text-gray-800 mb-4 md:mb-6 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3">
                        Reports Noise Level-During Diwali festival
                      </h3>
                      <DropdownSection
                        title="Report Noise Pollution during Diwali festival"
                        items={[]}
                        routePath="/environmental-quality/noise-pollution/diwali"
                      />
                      {diwaliDocs.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                          {diwaliDocs.map((doc, idx) => (
                            <DocumentCard key={idx} document={doc} />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  // Archive View Content
                  <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Archive Rules/Regulations */}
                    {archiveRulesDocs.length > 0 && (
                      <div>
                        <h3 className="text-[18px] md:text-[20px] font-bold text-gray-800 mb-4 md:mb-6 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3">
                          Rules/Regulations
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {archiveRulesDocs.map((doc, idx) => (
                            <DocumentCard key={idx} document={doc} />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Archive Reports-Noise Level During Ganesh Festival */}
                    <div>
                      <h3 className="text-[18px] md:text-[20px] font-bold text-gray-800 mb-4 md:mb-6 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3">
                        Reports-Noise Level During Ganesh Festival
                      </h3>
                      {archiveGaneshDocs.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          {archiveGaneshDocs.map((doc, idx) => (
                            <DocumentCard key={idx} document={doc} />
                          ))}
                        </div>
                      )}
                      <DropdownSection
                        title="Monitoring of Noise Pollution during Ganesh Festival"
                        items={[]}
                        routePath="/environmental-quality/noise-pollution/archive-ganesh"
                      />
                    </div>

                    {/* Archive Noise Monitoring */}
                    <div>
                      <h3 className="text-[18px] md:text-[20px] font-bold text-gray-800 mb-4 md:mb-6 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3">
                        Noise Monitoring
                      </h3>
                      <DropdownSection
                        title="Noise Monitoring in Metro Cities of Maharashtra"
                        items={[]}
                        routePath="/environmental-quality/noise-pollution/archive-metro-cities"
                      />
                    </div>

                    {/* Archive Reports Noise Level-During Diwali festival */}
                    <div>
                      <h3 className="text-[18px] md:text-[20px] font-bold text-gray-800 mb-4 md:mb-6 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3">
                        Reports Noise Level-During Diwali festival
                      </h3>
                      {archiveDiwaliDocs.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          {archiveDiwaliDocs.map((doc, idx) => (
                            <DocumentCard key={idx} document={doc} />
                          ))}
                        </div>
                      )}
                      <DropdownSection
                        title="Testing of fire crackers"
                        items={[]}
                        routePath="/environmental-quality/noise-pollution/fire-crackers"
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

export default NoisePollution;
