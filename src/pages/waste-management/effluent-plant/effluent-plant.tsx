import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, ChevronUp, FileText, Download } from "lucide-react";
import effluentmah from "/assets/effluentmah.png";
import DocumentCard from "../../../components/DocumentCard";
import PageBanner from "../../../components/PageBanner";
import Sidebar from "../../../components/Sidebar";
import { usePdfs, type PdfItem } from "../../../components/PdfDisplay";

const bannerImage = "/assets/standingorders.svg";

// Helper: convert CMS PDFs to document card format
const mapPdfsToDocuments = (pdfs: PdfItem[]) =>
  pdfs.map((p) => ({
    id: p.id,
    title: p.name || p.originalName,
    date: p.documentDate || p.uploadedAt,
    pdfUrl: p.azureUrl,
  }));

// Reusable Dropdown/Accordion Section — fully CMS-driven
const DropdownSection = ({
  title,
  routePath,
}: {
  title: string;
  routePath: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { pdfs } = usePdfs(routePath);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden mb-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between px-6 py-4 bg-gray-50/50 cursor-pointer hover:bg-gray-100/80 transition-colors"
      >
        <h4 className="text-[16px] font-bold text-gray-800">{title}</h4>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </div>
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="p-4 bg-white flex flex-col gap-2">
          {pdfs.length > 0 ? (
            pdfs.map((pdf) => (
              <a
                key={pdf.id}
                href={pdf.azureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 text-[14px] text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg transition-colors border-b border-gray-50 last:border-0 flex items-center justify-between group"
              >
                <span className="flex items-center gap-2 flex-1 font-medium">
                  <FileText className="w-4 h-4 text-red-500" />
                  {pdf.name || pdf.originalName}
                </span>
                <Download className="w-4 h-4 text-gray-400 group-hover:text-[#0085E2]" />
              </a>
            ))
          ) : (
            <div className="px-4 py-3 text-[14px] text-gray-400 italic">
              No documents available.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default function EffluentPlant() {
  // CMS hooks for doc card sections
  const { pdfs: generalPdfs } = usePdfs("/waste-management/effluent-plant/general");
  const { pdfs: guidelinesPdfs } = usePdfs("/waste-management/effluent-plant/guidelines");
  const { pdfs: stateLevelPdfs } = usePdfs("/waste-management/effluent-plant/state-level-committee");
  const { pdfs: successStoryPdfs } = usePdfs("/waste-management/effluent-plant/success-story");
  const { pdfs: localAreaPdfs } = usePdfs("/waste-management/effluent-plant/local-area-committee");

  // Fallback data for doc card sections
  const generalDocsFallback = [
    { id: "gen1", title: "Concept of CETP", date: "2024-01-01", pdfUrl: "#" },
    { id: "gen2", title: "Advantages of CETP", date: "2024-01-01", pdfUrl: "#" },
  ];

  const guidelinesDocsFallback = [
    { id: "gd1", title: "MOEF", date: "2024-01-01", pdfUrl: "#" },
    { id: "gd2", title: "ASIDE", date: "2024-01-01", pdfUrl: "#" },
    { id: "gd3", title: "DIPP", date: "2024-01-01", pdfUrl: "#" },
    { id: "gd4", title: "CETP Standards", date: "2024-01-01", pdfUrl: "#" },
  ];

  const stateLevelDocsFallback = [
    { id: "sl1", title: "State Govt. GR for State Level Co-ordination Committee for CETPs", date: "2024-01-01", pdfUrl: "#" },
    { id: "sl2", title: "Office Order for State Level Co-ordination Committee for CETPs by M.P.C.Board", date: "2024-01-01", pdfUrl: "#" },
  ];

  const localAreaDocsFallback = [
    { id: "lac1", title: "Mahad Region Local Area Committee Office Order.", date: "2024-01-01", pdfUrl: "#" },
    { id: "lac2", title: "Tarapur Region Local Area Committee Office Order.", date: "2024-01-01", pdfUrl: "#" },
  ];

  const generalDocs = generalPdfs.length > 0 ? mapPdfsToDocuments(generalPdfs) : generalDocsFallback;
  const guidelinesDocs = guidelinesPdfs.length > 0 ? mapPdfsToDocuments(guidelinesPdfs) : guidelinesDocsFallback;
  const stateLevelDocs = stateLevelPdfs.length > 0 ? mapPdfsToDocuments(stateLevelPdfs) : stateLevelDocsFallback;
  const successStoryDocs = successStoryPdfs.length > 0 ? mapPdfsToDocuments(successStoryPdfs) : [];
  const localAreaDocs = localAreaPdfs.length > 0 ? mapPdfsToDocuments(localAreaPdfs) : localAreaDocsFallback;

  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      {/* Top Banner Section */}
      <PageBanner title="Waste Management" image={bannerImage} />

      {/* Main Content with Sidebar */}
      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left Sidebar */}
            <Sidebar activeItem="Common Effluent Treatment Plant" />

            {/* Right Content Area */}
            <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="rounded-[24px] p-8 min-h-[400px] border border-gray-100 shadow-sm bg-white relative">
                {/* Header */}
                <h2 className="text-[24px] font-bold text-gray-900 uppercase mb-8 border-b border-gray-200 pb-4">
                  COMMON EFFLUENT TREATMENT PLANT
                </h2>

                {/* Map Image */}
                <div className="w-full bg-blue-50 rounded-xl overflow-hidden border border-blue-100 flex items-center justify-center min-h-[400px] mb-6">
                  <div className="text-center p-8 w-full h-full">
                    <img
                      src={effluentmah}
                      alt="Maharashtra Common Effluent Treatment Plant Map"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <div className="text-center mb-10 text-[#0085E2] font-medium text-[15px]">
                  Latest Common Effluent Treatment Plant reports at a glance
                </div>

                {/* 01 General Section */}
                <div>
                  <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3 mb-6">
                    01 General
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {generalDocs.map((doc) => (
                      <DocumentCard key={doc.id} document={doc} wide={false} />
                    ))}
                  </div>

                  <div className="flex flex-col gap-3 mt-4 px-2">
                    <Link
                      to="/waste-management/common-effluent-treatment-plant/high-court-orders"
                      className="text-gray-600 hover:text-[#0085E2] font-medium flex items-center gap-2 group transition-colors"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0085E2] group-hover:scale-125 transition-transform" />
                      High Court orders in PIL No.17/2011
                    </Link>
                    <Link
                      to="/waste-management/common-effluent-treatment-plant/affidavit-mpcb"
                      className="text-gray-600 hover:text-[#0085E2] font-medium flex items-center gap-2 group transition-colors"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0085E2] group-hover:scale-125 transition-transform" />
                      Affidavit filed by M.P.C.Board in PIL No.17/2011
                    </Link>
                  </div>
                </div>

                {/* Guidelines Section */}
                <div className="mt-10">
                  <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3 mb-6">
                    Guidelines
                  </h3>

                  <div className="mb-4 font-medium text-gray-700">
                    Financial Assistance Pattern
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {guidelinesDocs.map((doc) => (
                      <DocumentCard key={doc.id} document={doc} wide={false} />
                    ))}
                  </div>
                </div>

                {/* State Level Co-ordinate Committee Section */}
                <div className="mt-10">
                  <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3 mb-6">
                    State Level Co-ordinate Committee
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {stateLevelDocs.map((doc) => (
                      <DocumentCard key={doc.id} document={doc} wide={false} />
                    ))}
                  </div>

                  <DropdownSection
                    title="Minutes of committee meeting"
                    routePath="/waste-management/effluent-plant/state-committee-minutes"
                  />
                </div>

                {/* Success Story Section */}
                <div className="mt-10">
                  <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3 mb-6">
                    Success story
                  </h3>

                  {successStoryDocs.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                      {successStoryDocs.map((doc) => (
                        <DocumentCard key={doc.id} document={doc} wide={false} />
                      ))}
                    </div>
                  )}

                  <div className="flex flex-col gap-3 px-2">
                    <Link
                      to="/waste-management/common-effluent-treatment-plant/thane-belapur"
                      className="text-gray-600 hover:text-[#0085E2] font-medium flex items-center gap-2 group transition-colors"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0085E2] group-hover:scale-125 transition-transform" />
                      Thane-Belapur CETP, Navi Mumbai
                    </Link>
                    <div
                      className="text-gray-400 font-medium flex items-center gap-2"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                      PRIA CETP, Patalganga
                    </div>
                  </div>
                </div>

                {/* Local Area Committee */}
                <div className="mt-10">
                  <h3 className="text-[20px] font-bold text-gray-800 flex items-center gap-3 border-l-4 border-[#0085E2] pl-3 mb-6">
                    Local Area Committee
                  </h3>

                  {/* First Block — Mahad Region */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                    {localAreaDocs.length > 0 && (
                      <DocumentCard document={localAreaDocs[0]} wide={false} />
                    )}
                  </div>
                  <DropdownSection
                    title="Minutes of committee meeting"
                    routePath="/waste-management/effluent-plant/mahad-committee-minutes"
                  />

                  {/* Second Block — Tarapur Region */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4 mt-8">
                    {localAreaDocs.length > 1 && (
                      <DocumentCard document={localAreaDocs[1]} wide={false} />
                    )}
                  </div>
                  <DropdownSection
                    title="Minutes of committee meeting"
                    routePath="/waste-management/effluent-plant/tarapur-committee-minutes"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
