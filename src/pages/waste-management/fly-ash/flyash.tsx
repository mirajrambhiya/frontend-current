import { useState } from "react";
import { ChevronDown, ChevronUp, ChevronRight } from "lucide-react";
import PageBanner from "../../../components/PageBanner";
import Sidebar from "../../../components/Sidebar";
import { usePdfs, type PdfItem } from "../../../components/PdfDisplay";

const bannerImage = "/assets/standingorders.svg";

const DropdownSection = ({
  title,
  items,
}: {
  title: string;
  items: { text: string; link: string }[];
}) => {
  const [isOpen, setIsOpen] = useState(false);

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
        className={`transition-all duration-300 ease-in-out ${isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="p-4 bg-white flex flex-col gap-2">
          {items.length > 0 ? (
            items.map((item, idx) => (
              <a
                key={idx}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 text-[14px] text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg transition-colors border-b border-gray-50 last:border-0 flex items-center justify-between group"
              >
                <span className="flex-1 font-medium">{item.text}</span>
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

const pdfToItem = (pdf: PdfItem) => ({
  text: pdf.name || pdf.originalName || "Document",
  link: pdf.azureUrl,
});

export default function FlyAsh() {
  const { pdfs: rulesNotificationPdfs } = usePdfs("/waste-management/fly-ash/rules-notifications");
  const { pdfs: guidelinesPdfs } = usePdfs("/waste-management/fly-ash/guidelines");
  const { pdfs: actionPlanPdfs } = usePdfs("/waste-management/fly-ash/action-plans");
  const { pdfs: utilisationPdfs } = usePdfs("/waste-management/fly-ash/utilisation-reports");
  const { pdfs: compliancePdfs } = usePdfs("/waste-management/fly-ash/compliance-reports");
  const { pdfs: annualReportsPdfs } = usePdfs("/waste-management/fly-ash/annual-reports");

  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      <PageBanner title="Waste Management" image={bannerImage} />

      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            <Sidebar activeItem="Fly Ash" />

            <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="rounded-[24px] p-8 min-h-[400px] border border-gray-100 shadow-sm bg-white relative">
                <h2 className="text-[24px] font-bold text-gray-900 uppercase mb-8 border-b border-gray-200 pb-4">
                  Fly Ash Management
                </h2>

                <div className="flex flex-col gap-4">
                  <DropdownSection
                    title="Rules / Notifications"
                    items={rulesNotificationPdfs.map(pdfToItem)}
                  />
                  <DropdownSection
                    title="Guidelines"
                    items={guidelinesPdfs.map(pdfToItem)}
                  />
                  <DropdownSection
                    title="Action Plans"
                    items={actionPlanPdfs.map(pdfToItem)}
                  />
                  <DropdownSection
                    title="Utilisation Reports"
                    items={utilisationPdfs.map(pdfToItem)}
                  />
                  <DropdownSection
                    title="Compliance Reports"
                    items={compliancePdfs.map(pdfToItem)}
                  />
                  <DropdownSection
                    title="Annual Reports"
                    items={annualReportsPdfs.map(pdfToItem)}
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
