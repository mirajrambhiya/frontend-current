import { useState } from "react";
import PageBanner from "../../../components/PageBanner";
import Sidebar from "../../../components/Sidebar";
import { ChevronRight, ChevronDown, ChevronUp } from "lucide-react";
import standingorders from "/assets/standingorders.svg";
import {
  usePdfsByPrefixGrouped,
  type PdfItem,
} from "../../../components/PdfDisplay";

// Helper: map a CMS PDF to a DropdownItem
const pdfToItem = (pdf: PdfItem): DropdownItem => ({
  text: pdf.name || pdf.originalName || "Document",
  link: pdf.azureUrl,
});

/** Shorthand to pull a specific route's PDFs from the grouped map */
const route = (grouped: Record<string, PdfItem[]>, suffix: string) =>
  grouped[`/waste-management/solid-waste/${suffix}`] ?? [];

// Reusable Dropdown/Accordion Section
interface DropdownItem {
  text: string;
  link?: string;
  date?: string;
  subItems?: DropdownItem[];
}

const DropdownSection = ({
  title,
  items,
}: {
  title: string;
  items: (string | DropdownItem)[];
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const renderItem = (item: string | DropdownItem, idx: number) => {
    if (typeof item === "string") {
      return (
        <div
          key={idx}
          className="px-4 py-3 text-[14px] text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg cursor-pointer transition-colors border-b border-gray-50 last:border-0 flex items-center justify-between group"
        >
          <span className="flex-1 font-medium">{item}</span>
        </div>
      );
    } else if (item.subItems) {
      // Nested Dropdown Item
      return (
        <DropdownSection key={idx} title={item.text} items={item.subItems} />
      );
    } else if (item.link) {
      // Link Item
      return (
        <a
          key={idx}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-3 text-[14px] text-gray-600 hover:text-[#0085E2] hover:bg-blue-50 rounded-lg cursor-pointer transition-colors border-b border-gray-50 last:border-0 flex items-center justify-between group block"
        >
          <div className="flex flex-col flex-1">
            <span className="font-medium">{item.text}</span>
            {item.date && (
              <span className="text-xs text-gray-400 mt-0.5">{item.date}</span>
            )}
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#0085E2]" />
        </a>
      );
    } else {
      // Plain Text Item (Description)
      return (
        <div
          key={idx}
          className="px-4 py-3 text-[14px] text-gray-600 border-b border-gray-50 last:border-0"
        >
          <span className="flex-1 leading-relaxed">{item.text}</span>
        </div>
      );
    }
  };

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
        className={`transition-all duration-300 ease-in-out ${isOpen ? "max-h-[3000px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="p-4 bg-white flex flex-col gap-2">
          {items.length > 0 ? (
            items.map((item, idx) => renderItem(item, idx))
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

const SolidWaste = () => {
  const [isArchive, setIsArchive] = useState(false);

  // Single fetch for ALL solid-waste PDFs (replaces 15 individual usePdfs calls)
  const { grouped } = usePdfsByPrefixGrouped("/waste-management/solid-waste");

  const rulesNotificationPdfs = route(grouped, "rules-notification");
  const grOfficeOrderPdfs = route(grouped, "gr-office-order");
  const guidelinesPdfs = route(grouped, "guidelines");
  const cpheeoGuidelinesPdfs = route(grouped, "guidelines-cpheeo");
  const committeesPdfs = route(grouped, "committees");
  const ulbListPdfs = route(grouped, "ulb-list");
  const swmMaharashtraPdfs = route(grouped, "swm-maharashtra");
  const annualReportsPdfs = route(grouped, "annual-reports");
  const modelTenderPdfs = route(grouped, "model-tender");
  const modelTenderBiominingPdfs = route(grouped, "model-tender-biomining");
  const currentActivitiesPdfs = route(grouped, "current-activities");
  const workshopGalleryPdfs = route(grouped, "workshop-gallery");
  const ngtOrdersPdfs = route(grouped, "ngt-orders");
  const archiveAnnualReportsPdfs = route(grouped, "archive-annual-reports");
  const archiveOtherDocsPdfs = route(grouped, "archive-other-docs");

  // ── Hardcoded items with real (non-#) links ─────────────────────────────────

  const onlinePortal = [
    {
      text: "for submission of daily and monthly data of generation and treatment (ward wise)",
      link: "https://swm.ecmpcb.in/",
    },
  ];

  const guidelinesBase: DropdownItem[] = [
    { text: "MoEF & CC", link: "https://moef.gov.in/" },
    { text: "CPCB", link: "https://cpcb.nic.in/technical-guuidelines/" },
    {
      text: "Ministry of Housing and Urban Affairs, Government of India:- Central Public Health & Environmental Engineering Organization (CPHEEO)",
      subItems: cpheeoGuidelinesPdfs.map(pdfToItem),
    },
  ];

  const committeesBase: DropdownItem[] = [
    {
      text: "State Level Monitoring Committee",
      subItems: [
        {
          text: "Constituted as per Hon'ble NGT order dated 16/01/2019 for effective implementation of Solid Waste Management Rules, 2016 and Other issues mentioned in the order.",
        },
      ],
    },
    {
      text: "Technical Advisory Committee",
      subItems: [
        {
          text: "Constituted for implementation of Solid Waste management in the State of Maharashtra under the Chairmanship of Rtd. IAS Officer.",
        },
      ],
    },
    {
      text: "Divisional level Committee",
      subItems: [
        {
          text: "Constituted for Monitoring of implementation of Solid Waste management in the State of Maharashtra under the Chairmanship of Rtd. IAS Officers.",
        },
      ],
    },
    {
      text: "Special Task Force",
      subItems: [
        {
          text: "Special Task Force are constituted for implementation of Solid Waste management in District level as per the Hon'ble NGT Order in respect of O.A. 606/2018.",
        },
      ],
    },
  ];

  const modelTenderBase: DropdownItem[] = [
    { text: "Solid Waste Management", link: "/notices/modeltenderdoc" },
    {
      text: "Bio-mining (Legacy Waste)",
      subItems: modelTenderBiominingPdfs.map(pdfToItem),
    },
  ];

  const workshop: DropdownItem[] = [
    {
      text: "MPCB has organized Divisional Level Workshop for newly formed Nagarpanchayats in Aurangabad, Nashik, Kokan, Nagpur and Pune Division in month August 2019 and January 2020.",
    },
    {
      text: "Photo Gallery",
      subItems: workshopGalleryPdfs.map(pdfToItem),
    },
  ];

  const publicAwareness: DropdownItem[] = [
    { text: "Photo Gallery", link: "/photo-gallery" },
    {
      text: "Awareness",
      subItems: [
        {
          text: "Holi Festival",
          subItems: [
            {
              text: "Photos",
              link: "/waste-management/solid-waste/holi-festival-photos",
            },
            {
              text: "Videos",
              link: "/waste-management/solid-waste/holi-festival-videos",
            },
          ],
        },
        {
          text: "Ganesh Festival",
          subItems: [
            {
              text: "Photos",
              link: "/waste-management/solid-waste/ganesh-festival-photos",
            },
            {
              text: "Videos",
              link: "/waste-management/solid-waste/ganesh-festival-videos",
            },
          ],
        },
        {
          text: "Diwali Festival",
          subItems: [
            {
              text: "Photos",
              link: "/waste-management/solid-waste/diwali-festival-photos",
            },
            {
              text: "Videos",
              link: "/waste-management/solid-waste/diwali-festival-videos",
            },
          ],
        },
        {
          text: "World Environment Day",
          subItems: [
            {
              text: "Photos",
              link: "/waste-management/solid-waste/world-environment-day-photos",
            },
            {
              text: "Videos",
              link: "/waste-management/solid-waste/world-environment-day-videos",
            },
          ],
        },
        {
          text: "Wari Festival",
          subItems: [
            {
              text: "Photos",
              link: "/waste-management/solid-waste/wari-festival-photos",
            },
            {
              text: "Videos",
              link: "/waste-management/solid-waste/wari-festival-videos",
            },
          ],
        },
        {
          text: "Dahi handi",
          subItems: [
            {
              text: "Photos",
              link: "/waste-management/solid-waste/dahi-handi-photos",
            },
            {
              text: "Videos",
              link: "/waste-management/solid-waste/dahi-handi-videos",
            },
          ],
        },
        {
          text: "Miscellaneous Programs",
          subItems: [
            {
              text: "Photos",
              link: "/waste-management/solid-waste/miscellaneous-photos",
            },
            { text: "Videos", link: "/video-gallery" },
          ],
        },
        {
          text: "Green Theatre Festival",
          subItems: [
            {
              text: "Photos",
              link: "/waste-management/solid-waste/green-theatre-festival-photos",
            },
            {
              text: "Videos",
              link: "/waste-management/solid-waste/green-theatre-festival-videos",
            },
          ],
        },
        {
          text: "Archive",
          subItems: [
            {
              text: "2004",
              link: "/waste-management/solid-waste/archive/2004",
            },
            {
              text: "2005",
              link: "/waste-management/solid-waste/archive/2005",
            },
            {
              text: "2006",
              link: "/waste-management/solid-waste/archive/2006",
            },
            {
              text: "2008",
              link: "/waste-management/solid-waste/archive/2008",
            },
            {
              text: "2009",
              link: "/waste-management/solid-waste/archive/2009",
            },
            {
              text: "2011",
              link: "/waste-management/solid-waste/archive/2011",
            },
            {
              text: "2018",
              link: "/waste-management/solid-waste/archive/2018",
            },
            {
              text: "2019",
              link: "/waste-management/solid-waste/archive/2019",
            },
            {
              text: "2020",
              link: "/waste-management/solid-waste/archive/2020",
            },
            {
              text: "2021",
              link: "/waste-management/solid-waste/archive/2021",
            },
            {
              text: "2022",
              link: "/waste-management/solid-waste/archive/2022",
            },
            {
              text: "2023",
              link: "/waste-management/solid-waste/archive/2023",
            },
            {
              text: "2024",
              link: "/waste-management/solid-waste/archive/2024",
            },
          ],
        },
      ],
    },
  ];

  const ngtOrdersBase: DropdownItem[] = [
    {
      text: "1. O.A. No. 606/2018 - Compliance of Municipal Solid Waste Management Rules, 2016",
    },
  ];

  // ── Merge CMS PDFs into items ────────────────────────────────────────────────

  // Pure CMS sections
  const rulesNotificationItems = rulesNotificationPdfs.map(pdfToItem);
  const grOfficeOrderItems = grOfficeOrderPdfs.map(pdfToItem);
  const swmMaharashtraItems = swmMaharashtraPdfs.map(pdfToItem);
  const annualReportsItems = annualReportsPdfs.map(pdfToItem);
  const ulbListItems = ulbListPdfs.map(pdfToItem);
  const currentActivitiesItems = currentActivitiesPdfs.map(pdfToItem);
  const archiveAnnualReportsItems = archiveAnnualReportsPdfs.map(pdfToItem);

  // Mixed sections (keep hardcoded structural items, append CMS PDFs)
  const guidelinesItems: DropdownItem[] = [
    ...guidelinesBase,
    ...guidelinesPdfs.map(pdfToItem),
  ];
  const committeesItems: DropdownItem[] = [
    ...committeesBase,
    ...committeesPdfs.map(pdfToItem),
  ];
  const modelTenderItems: DropdownItem[] = [
    ...modelTenderBase,
    ...modelTenderPdfs.map(pdfToItem),
  ];
  const ngtOrdersItems: DropdownItem[] = [
    ...ngtOrdersBase,
    ...ngtOrdersPdfs.map(pdfToItem),
  ];

  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      <PageBanner title="Waste Management" image={standingorders} />

      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar */}
            <Sidebar activeItem="Solid Waste Management" />

            {/* Main Content Area */}
            <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="rounded-[24px] p-8 min-h-[400px] border border-gray-100 shadow-sm bg-white relative">
                {/* Header & Toggle */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4 gap-4">
                  <h2 className="text-[24px] font-bold text-gray-900 uppercase">
                    {isArchive
                      ? "Archive: Solid Waste Management"
                      : "SOLID WASTE MANAGEMENT"}
                  </h2>

                  {/* Toggle Switch */}
                  <div className="flex items-center bg-gray-100 p-1 rounded-full shrink-0 w-fit">
                    <button
                      onClick={() => setIsArchive(false)}
                      className={`cursor-pointer px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                        !isArchive
                          ? "bg-white text-[#0085E2] shadow-sm"
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      Current
                    </button>
                    <button
                      onClick={() => setIsArchive(true)}
                      className={`cursor-pointer px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                        isArchive
                          ? "bg-white text-[#0085E2] shadow-sm"
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      Archive
                    </button>
                  </div>
                </div>

                {/* Content */}
                {!isArchive ? (
                  <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="mb-8">
                      <p className="text-gray-600 leading-relaxed mb-6">
                        Information related to Solid Waste Management in
                        Maharashtra.
                      </p>
                    </div>

                    <DropdownSection
                      title="Online Portal for Municipal Corporations and Councils"
                      items={onlinePortal}
                    />
                    <DropdownSection
                      title="Rules/Notification"
                      items={rulesNotificationItems}
                    />
                    <DropdownSection
                      title="Manual/ Guidelines- Technical Guidelines for Solid Waste Management"
                      items={guidelinesItems}
                    />
                    <DropdownSection
                      title="G. R. / Office Order"
                      items={grOfficeOrderItems}
                    />
                    <DropdownSection
                      title="Committees constituted for implementation of Solid Waste Management"
                      items={committeesItems}
                    />
                    <DropdownSection
                      title="List of Urban Local Bodies"
                      items={ulbListItems}
                    />
                    <DropdownSection
                      title="Solid Waste Management in the Maharashtra"
                      items={swmMaharashtraItems}
                    />
                    <DropdownSection
                      title="Annual Report"
                      items={annualReportsItems}
                    />
                    <DropdownSection
                      title="Model Tender Document"
                      items={modelTenderItems}
                    />
                    <DropdownSection
                      title="Current Activities"
                      items={currentActivitiesItems}
                    />
                    <DropdownSection title="Workshop" items={workshop} />
                    <DropdownSection
                      title="Public awareness"
                      items={publicAwareness}
                    />
                    <DropdownSection
                      title="Hon'ble NGT orders and Compliance"
                      items={ngtOrdersItems}
                    />
                  </div>
                ) : (
                  <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <DropdownSection
                      title="Annual Report"
                      items={archiveAnnualReportsItems}
                    />
                    {archiveOtherDocsPdfs.map((pdf, idx) => (
                      <a
                        key={idx}
                        href={pdf.azureUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between px-6 py-4 bg-gray-50/50 cursor-pointer hover:bg-gray-100/80 transition-colors border border-gray-200 rounded-xl mb-0 shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
                      >
                        <h4 className="text-[16px] font-bold text-gray-800 pr-4">
                          {pdf.name || pdf.originalName}
                        </h4>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SolidWaste;
