import { useState } from "react";
import { ChevronDown, ChevronUp, ChevronRight, ExternalLink } from "lucide-react";
import DocumentCard from "../../../components/DocumentCard";
import PageBanner from "../../../components/PageBanner";
import Sidebar from "../../../components/Sidebar";
import { usePdfs, type PdfItem } from "../../../components/PdfDisplay";

const bannerImage = "/assets/standingorders.svg";

const pdfToDoc = (pdf: PdfItem) => ({
  id: pdf.id.toString(),
  title: pdf.name || pdf.originalName || "Document",
  pdfUrl: pdf.azureUrl,
  description: pdf.description ?? undefined,
  fileSize: pdf.fileSize ?? undefined,
});

// Pure CMS accordion — fetches documents from the given CMS route
const DropdownSection = ({
  title,
  routePath,
  isOpenDefault = false,
}: {
  title: string;
  routePath: string;
  isOpenDefault?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(isOpenDefault);
  const { pdfs } = usePdfs(routePath);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden mb-2 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between px-6 py-4 bg-gray-50/50 cursor-pointer hover:bg-gray-100/80 transition-colors"
      >
        <h4 className="text-[15px] font-semibold text-gray-800">{title}</h4>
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
          {pdfs.length > 0 ? (
            pdfs.map((pdf, idx) => (
              <a
                key={idx}
                href={pdf.azureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 text-[14px] text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg transition-colors border-b border-gray-50 last:border-0 flex items-center justify-between group"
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

// Structural container — holds child components (nested dropdowns, links, etc.)
const ContainerDropdown = ({
  title,
  children,
  isOpenDefault = false,
}: {
  title: string;
  children: React.ReactNode;
  isOpenDefault?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(isOpenDefault);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden mb-2 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between px-6 py-4 bg-gray-50/50 cursor-pointer hover:bg-gray-100/80 transition-colors"
      >
        <h4 className="text-[15px] font-semibold text-gray-800">{title}</h4>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </div>
      <div
        className={`transition-all duration-300 ease-in-out ${isOpen ? "max-h-[5000px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="p-4 bg-white flex flex-col gap-2">{children}</div>
      </div>
    </div>
  );
};

const inspectionCities = [
  { label: "Amravati", slug: "amravati" },
  { label: "Aurangabad", slug: "aurangabad" },
  { label: "Chandrapur", slug: "chandrapur" },
  { label: "Kalyan", slug: "kalyan" },
  { label: "Kolhapur", slug: "kolhapur" },
  { label: "Mumbai", slug: "mumbai" },
  { label: "Nagpur", slug: "nagpur" },
  { label: "Nashik", slug: "nashik" },
  { label: "Navi Mumbai", slug: "navi-mumbai" },
  { label: "Pune", slug: "pune" },
  { label: "Thane", slug: "thane" },
];

export default function BiomedicalWaste() {
  const [isArchive, setIsArchive] = useState(false);

  // Archive grid & hospital list fetched at top level
  const { pdfs: archivePdfs } = usePdfs("/waste-management/biomedical-waste/archive-docs");
  const { pdfs: hospitalListPdfs } = usePdfs("/waste-management/biomedical-waste/archive-hospital-list");

  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      <PageBanner title="Waste Management" image={bannerImage} />

      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            <Sidebar activeItem="Biomedical Waste" />

            <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="rounded-[24px] p-8 min-h-[400px] border border-gray-100 shadow-sm bg-white relative">

                {/* Header with Current / Archive toggle */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4 gap-4">
                  <h2 className="text-[24px] font-bold text-gray-900 uppercase">
                    {isArchive ? "Archive: BIO MEDICAL WASTE MANAGEMENT" : "BIO MEDICAL WASTE MANAGEMENT"}
                  </h2>
                  <div className="flex items-center bg-gray-100 p-1 rounded-full shrink-0">
                    <button
                      onClick={() => setIsArchive(false)}
                      className={`cursor-pointer px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${!isArchive ? "bg-white text-[#0085E2] shadow-sm" : "text-gray-500 hover:text-gray-700"
                        }`}
                    >
                      Current
                    </button>
                    <button
                      onClick={() => setIsArchive(true)}
                      className={`cursor-pointer px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${isArchive ? "bg-white text-[#0085E2] shadow-sm" : "text-gray-500 hover:text-gray-700"
                        }`}
                    >
                      Archive
                    </button>
                  </div>
                </div>

                {!isArchive ? (
                  <div className="flex flex-col gap-2 animate-in fade-in slide-in-from-bottom-4 duration-500">

                    {/* Combined Consent & Authorization */}
                    <DropdownSection
                      title="Combined Consent and BMW Authorization"
                      routePath="/waste-management/biomedical-waste/authorization"
                    />

                    {/* Fee Structure — open by default */}
                    <DropdownSection
                      title="Fee Structure"
                      routePath="/waste-management/biomedical-waste/fee-structure"
                      isOpenDefault={true}
                    />

                    {/* Rules / Notifications */}
                    <DropdownSection
                      title="Rules / Regulations / Notifications / Memorandum / CPCB / MOEF & CC Communications"
                      routePath="/waste-management/biomedical-waste/rules-notifications"
                    />

                    {/* Guidelines */}
                    <DropdownSection
                      title="Guidelines for Biomedical Waste Management"
                      routePath="/waste-management/biomedical-waste/guidelines"
                    />

                    {/* Reports (nested) */}
                    <ContainerDropdown title="Reports">
                      <DropdownSection
                        title="BMW Annual Report for Calendar Year"
                        routePath="/waste-management/biomedical-waste/annual-reports"
                      />
                      <DropdownSection
                        title="Training Resources"
                        routePath="/waste-management/biomedical-waste/training-material"
                      />
                    </ContainerDropdown>

                    {/* Other Information (nested) */}
                    <ContainerDropdown title="Other Information">
                      <DropdownSection
                        title="List of Common Bio Medical Waste Treatment Facility in Maharashtra"
                        routePath="/waste-management/biomedical-waste/cbmwtf"
                      />
                      <DropdownSection
                        title="State and District Advisory Committee"
                        routePath="/waste-management/biomedical-waste/advisory-committee"
                      />
                    </ContainerDropdown>

                    {/* COVID-19 */}
                    <DropdownSection
                      title="COVID-19 Update"
                      routePath="/waste-management/biomedical-waste/covid-updates"
                    />

                    {/* Awareness (nested) */}
                    <ContainerDropdown title="Awareness">
                      <DropdownSection
                        title="Awareness Materials"
                        routePath="/waste-management/biomedical-waste/awareness"
                      />
                      <DropdownSection
                        title="Events"
                        routePath="/waste-management/biomedical-waste/events"
                      />
                    </ContainerDropdown>

                    {/* Unique Identification Number of HCF */}
                    <DropdownSection
                      title="Unique Identification Number of HCF in State of Maharashtra"
                      routePath="/waste-management/biomedical-waste/uid-hcf"
                    />

                    {/* Inventorisation (external links + CMS docs) */}
                    <ContainerDropdown title="Inventorisation of Health Care Facilities in the State of Maharashtra">
                      <a
                        href="https://mpcbonline.in/MpcbWebportal/home/survey-map"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-3 text-[14px] text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg transition-colors border-b border-gray-50 flex items-center justify-between group"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#0085E2] mt-1.5 shrink-0" />
                          <span className="font-medium">GIS Map of HCF Survey</span>
                        </div>
                        <ExternalLink className="w-4 h-4 text-[#0085E2] shrink-0" />
                      </a>
                      <a
                        href="https://mpcbonline.in/MpcbWebportal/user/user-master-view"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-3 text-[14px] text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg transition-colors border-b border-gray-50 flex items-center justify-between group"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#0085E2] mt-1.5 shrink-0" />
                          <span className="font-medium">Information about the Surveyor</span>
                        </div>
                        <ExternalLink className="w-4 h-4 text-[#0085E2] shrink-0" />
                      </a>
                      <DropdownSection
                        title="Letters / Documents"
                        routePath="/waste-management/biomedical-waste/inventorisation-docs"
                      />
                    </ContainerDropdown>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">

                    {/* Archive document grid */}
                    {archivePdfs.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                        {archivePdfs.map((pdf, idx) => (
                          <DocumentCard key={idx} document={pdfToDoc(pdf)} wide={false} />
                        ))}
                      </div>
                    )}

                    {/* Database of hospital having 100 beds */}
                    <ContainerDropdown title="Database of the hospital having 100 beds and above as on 23.02.2012">
                      <div className="text-[14px] text-gray-600 space-y-4 px-2">
                        <p className="leading-relaxed">
                          The list of hospital having 100 beds and above to which Board has granted authorization under Bio-Medical waste Rules is prepared and displayed for information of the hospital authority. Comments / Suggestions are invited from the hospital authority.
                        </p>
                        <div className="font-semibold text-gray-800 pl-4 border-l-4 border-[#0085E2] py-2 bg-blue-50/50 rounded-r-lg space-y-0.5">
                          <p>Regional Officer, BMW Division,</p>
                          <p>Maharashtra Pollution Control Board</p>
                          <p>3rd Floor, Kalpataru Point,</p>
                          <p>Opp. Cine Planet Cinema,</p>
                          <p>Sion (E), Mumbai – 400 022.</p>
                          <p>Phone / Fax – 24044533</p>
                          <p>
                            Email:{" "}
                            <a href="mailto:robmw@mpcb.gov.in" className="text-[#0085E2] hover:underline font-normal">
                              robmw@mpcb.gov.in
                            </a>
                          </p>
                        </div>
                        <p className="leading-relaxed">
                          The list has been prepared based on the available data and records and it is possible that some hospitals have been left out inadvertently in this list.{" "}
                          {hospitalListPdfs.length > 0 ? (
                            <a
                              href={hospitalListPdfs[0].azureUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#0085E2] font-semibold hover:underline"
                            >
                              Click here for list
                            </a>
                          ) : (
                            <span className="text-gray-400 italic">(list not yet uploaded)</span>
                          )}
                        </p>
                        <p className="leading-relaxed">
                          The hospitals falling in this category, but whose names or authorization status is not appearing in the list should immediately get in touch. If any hospital has applied for renewal but is not reflected in the list, they should send details of the application like date of submission, office where application is submitted, fees paid, D.R. No. and date, etc. to the above address.
                        </p>
                        <p className="leading-relaxed">
                          Board is requesting all hospitals falling in this category to provide their email address and contact number of the concerned person for faster communication at{" "}
                          <a href="mailto:robmw@mpcb.gov.in" className="text-[#0085E2] hover:underline">
                            robmw@mpcb.gov.in
                          </a>
                        </p>
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-yellow-800 text-sm">
                          <strong>Note:</strong> All HCEs are advised to apply for renewal of authorization at least three months before the expiry of the earlier authorization.
                        </div>
                      </div>
                    </ContainerDropdown>

                    {/* CPCB Communication */}
                    <DropdownSection
                      title="CPCB Communication"
                      routePath="/waste-management/biomedical-waste/archive-cpcb-communication"
                    />

                    {/* Inspection reports by city */}
                    <ContainerDropdown title="Inspection Report of CBMWTDF from September 2013">
                      {inspectionCities.map(({ label, slug }) => (
                        <DropdownSection
                          key={slug}
                          title={label}
                          routePath={`/waste-management/biomedical-waste/inspection-${slug}`}
                        />
                      ))}
                    </ContainerDropdown>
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
