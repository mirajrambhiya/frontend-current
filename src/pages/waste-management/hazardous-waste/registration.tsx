import { useState } from "react";
import { ChevronDown, ChevronUp, ChevronRight } from "lucide-react";
import PageBanner from "../../../components/PageBanner.tsx";
import Sidebar from "../../../components/Sidebar.tsx";
import { usePdfs } from "../../../components/PdfDisplay";

// Pure CMS accordion — items come entirely from usePdfs, no hardcoded labels
const DropdownSection = ({ title, routePath }: { title: string; routePath: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { pdfs } = usePdfs(routePath);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden mb-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between px-6 py-4 bg-gray-50/50 cursor-pointer hover:bg-gray-100/80 transition-colors"
      >
        <h4 className="text-[16px] font-semibold text-gray-800">{title}</h4>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </div>
      <div
        className={`transition-all duration-300 ease-in-out ${isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="p-4 bg-white flex flex-col gap-3">
          {pdfs.length > 0 ? (
            pdfs.map((pdf, idx) => (
              <a
                key={idx}
                href={pdf.azureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-[14px] text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg transition-colors border-b border-gray-50 last:border-0 flex items-center justify-between group"
              >
                <span className="flex-1 font-medium">{pdf.name || pdf.originalName}</span>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#0085E2] shrink-0" />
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

function Registration() {
  const { pdfs: generalPdfs } = usePdfs("/waste-management/hazardous-waste/registration-general");

  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      <PageBanner title="Waste Management" />

      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            <Sidebar activeItem="Hazardous Waste" />

            <div className="flex-1">
              <div className="rounded-[24px] p-8 min-h-[400px] border border-gray-100 shadow-sm bg-white relative">
                <h2 className="text-[20px] font-bold text-gray-900 mb-2 uppercase leading-snug">
                  REGISTRATION OF RECYCLERS/REPROCESSORS OF HAZARDOUS WASTE AND
                  E-WASTE
                </h2>
                <p className="text-[14px] text-gray-600 mb-6 pb-4 border-b border-gray-100">
                  Constitution of MPCB Registration Committee for Environmental
                  Sound Management of Hazardous Waste
                </p>

                {/* General Documents List */}
                {generalPdfs.length > 0 && (
                  <div className="mb-8 pl-4 border-l-2 border-[#0085E2]/30">
                    <div className="flex flex-col gap-3">
                      {generalPdfs.map((pdf, idx) => (
                        <a
                          key={idx}
                          href={pdf.azureUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[15px] font-medium text-gray-700 hover:text-[#0085E2] flex items-center group transition-colors"
                        >
                          <svg
                            className="w-4 h-4 mr-2 text-[#0085E2]/70 group-hover:text-[#0085E2] shrink-0 transition-colors"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="flex-1 break-words">{pdf.name || pdf.originalName}</span>
                          <ChevronRight className="w-4 h-4 ml-2 text-gray-300 group-hover:text-[#0085E2] shrink-0 transition-colors opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <DropdownSection
                    title="Minutes of committee meeting 2022-23"
                    routePath="/waste-management/hazardous-waste/minutes-2022-23"
                  />
                  <DropdownSection
                    title="Minutes of committee meeting 2023-24"
                    routePath="/waste-management/hazardous-waste/minutes-2023-24"
                  />
                  <DropdownSection
                    title="Minutes of committee meeting 2024-25"
                    routePath="/waste-management/hazardous-waste/minutes-2024-25"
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

export default Registration;
