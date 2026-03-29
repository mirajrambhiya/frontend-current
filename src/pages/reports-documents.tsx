import { useState } from 'react';
import { ChevronRight, ChevronLeft, ChevronDown } from 'lucide-react';
import DocumentCard from '../components/DocumentCard';
import { useNavigate } from '@tanstack/react-router';
import { usePdfsByPrefixGrouped } from '@/components/PdfDisplay';

const standingorders = "/assets/standingorders.svg";
const mpcblogo = "/assets/mpcblogo.png";

// Budget Colors for E-Bulletin Cards
const budgetColors = [
    "bg-green-500",
    "bg-cyan-500",
    "bg-red-400",
    "bg-green-400",
    "bg-orange-500",
    "bg-yellow-500",
    "bg-blue-400",
    "bg-gray-100",
    "bg-lime-500",
];

const EBulletinCard = ({ title, color, pdfUrl }: { title: string; color: string; pdfUrl: string }) => {
    const isLight = color === "bg-gray-100";
    const textColor = isLight ? "text-gray-700" : "text-white/90";
    const borderColor = isLight ? "border-green-500" : "border-yellow-400";
    const match = title.match(/MPCB E-Bulletin for (.*) (\d{4})/);
    const dateDisplay = match ? (
        <>
            <p className="text-[11px] font-medium uppercase">{match[1]}</p>
            <p className="text-[13px] font-bold">{match[2]}</p>
        </>
    ) : (
        <p className="text-[12px] font-bold break-words px-2">{title}</p>
    );

    return (
        <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="block w-full max-w-[262px] mx-auto">
            <div className={`${color} ${borderColor} border-4 rounded-2xl p-6 flex flex-col items-center justify-between h-[310px] cursor-pointer hover:shadow-lg transition-shadow duration-200 w-full`}>
                <p className={`text-[12px] font-semibold ${textColor} text-center tracking-wide`}>
                    MAHARASHTRA POLLUTION CONTROL BOARD
                </p>
                <div className={`${textColor} w-16 h-16 flex items-center justify-center`}>
                    <img src={mpcblogo} alt="MPCB Logo" className="w-full h-full" />
                </div>
                <div className={`text-center ${textColor}`}>
                    <p className="text-[10px] font-medium opacity-80 mb-1">E-BULLETIN</p>
                    {dateDisplay}
                </div>
            </div>
        </a>
    );
};

const PaginatedSection = ({ documents }: { documents: any[] }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [isViewAll, setIsViewAll] = useState(false);
    const ITEMS_PER_PAGE = 4;

    const totalPages = Math.ceil(documents.length / ITEMS_PER_PAGE);

    const currentDocuments = isViewAll
        ? documents
        : documents.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const toggleViewAll = () => {
        setIsViewAll(!isViewAll);
        setCurrentPage(1);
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
        <div className="mt-0">
            <div className="flex justify-end mb-4">
                {documents.length > ITEMS_PER_PAGE && (
                    <button
                        onClick={toggleViewAll}
                        className="px-4 py-2 text-sm font-medium text-[#0085E2] bg-blue-50 hover:bg-[#0085E2] hover:text-white cursor-pointer rounded-full transition-all duration-300"
                    >
                        {isViewAll ? "Show Less" : "View All"}
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {currentDocuments.map((doc) => (
                    <DocumentCard
                        key={doc.id}
                        document={doc}
                        wide={false}
                    />
                ))}
            </div>

            {!isViewAll && totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-4">
                    <button
                        onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
                        disabled={currentPage === 1}
                        className={`w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 transition-colors cursor-pointer ${currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2]'}`}
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>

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

                    <button
                        onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className={`w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 transition-colors cursor-pointer ${currentPage === totalPages ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2]'}`}
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            )}
        </div>
    );
};

const sidebarTabs = [
    "Success Stories",
    "Annual Reports Of MPCB",
    {
        title: "Environmental Quality/Status Reports",
        subItems: [
            "Air",
            "Water",
            "Specific River",
            "Coastal Ecology",
            "Ground Water",
            "E-Waste",
            "Biomedical",
            "Municipal Solid Waste",
            "State of Environment Report",
            "City Status",
            "Voc Studies"
        ]
    },
    "Comprehensive Study Reports of Polluted River Streches",
    "Workshops/Training",
    "Environmental Improvement and Action Plans",
    "Guidelines",
    "E bulletin"
];

const ENV_QUALITY_ROUTES: Record<string, string> = {
    "Air": "/reports-documents/env-quality/air",
    "Water": "/reports-documents/env-quality/water",
    "Specific River": "/reports-documents/env-quality/specific-river",
    "Coastal Ecology": "/reports-documents/env-quality/coastal-ecology",
    "Ground Water": "/reports-documents/env-quality/ground-water",
    "E-Waste": "/reports-documents/env-quality/e-waste",
    "Biomedical": "/reports-documents/env-quality/biomedical",
    "Municipal Solid Waste": "/reports-documents/env-quality/municipal-solid-waste",
    "State of Environment Report": "/reports-documents/env-quality/state-of-environment",
    "City Status": "/reports-documents/env-quality/city-status",
    "Voc Studies": "/reports-documents/env-quality/voc-studies",
};

function ReportsDocuments() {
    const [selectedTab, setSelectedTab] = useState("Success Stories");
    const [expandedTab, setExpandedTab] = useState<string | null>(null);

    const navigate = useNavigate();

    const { grouped } = usePdfsByPrefixGrouped('/reports-documents/env-quality');

    const toCms = (routePath: string) =>
        (grouped[routePath] || []).map((p: any) => ({
            id: p.id,
            title: p.name || p.originalName,
            pdfUrl: p.azureUrl,
        }));

    const handleTabClick = (tab: string | any, isDropdown = false) => {
        const tabName = typeof tab === 'string' ? tab : tab.title;

        if (tabName === "Annual Reports Of MPCB") {
            navigate({ to: '/about/annualreport' });
            return;
        }

        if (isDropdown) {
            setExpandedTab(expandedTab === tabName ? null : tabName);
        } else {
            setSelectedTab(tabName);
            setExpandedTab(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // Hardcoded fallback data for Environmental Quality sub-items
    const airReportsFallback = [
        { id: 'ar1', title: "Air Quality Report 2019-20", pdfUrl: "#" },
        { id: 'ar2', title: "Air Quality Report 2018-19", pdfUrl: "#" },
        { id: 'ar3', title: "Air Quality Report 2017-18", pdfUrl: "#" },
        { id: 'ar4', title: "Air Quality Report 2016-17", pdfUrl: "#" },
        { id: 'ar5', title: "Air Quality Report 2015-16", pdfUrl: "#" },
        { id: 'ar6', title: "Air Quality Report 2014-15", pdfUrl: "#" },
        { id: 'ar7', title: "Air Quality Report 2013-14", pdfUrl: "#" },
        { id: 'ar8', title: "Air Quality Report 2012-13", pdfUrl: "#" },
        { id: 'ar9', title: "Air Quality Report 2011-12", pdfUrl: "#" },
        { id: 'ar10', title: "Air Quality Assessment,Emissions Inventory and Source Apportionment Studies:Mumbai-report by cpcb 2010", pdfUrl: "#" },
        { id: 'ar11', title: "Air Quality Monitoring and Emission Source Apportionment Study Pune-report by cpcb 2010", pdfUrl: "#" }
    ];

    const waterReportsFallback = [
        { id: 'wr1', title: "Water Quality Report 2023-24", pdfUrl: "#" },
        { id: 'wr2', title: "Water Quality Report 2022-23", pdfUrl: "#" },
        { id: 'wr3', title: "Water Quality Report 2021-22", pdfUrl: "#" },
        { id: 'wr4', title: "Water Quality Report 2020-21", pdfUrl: "#" },
        { id: 'wr5', title: "Water Quality Report 2019-20", pdfUrl: "#" },
        { id: 'wr6', title: "Water Quality Report 2018-19", pdfUrl: "#" },
        { id: 'wr7', title: "Water Quality Report 2017-18", pdfUrl: "#" },
        { id: 'wr8', title: "Water Quality Report 2016-17", pdfUrl: "#" },
        { id: 'wr9', title: "Water Quality Report 2015-16", pdfUrl: "#" },
        { id: 'wr10', title: "Water Quality Report 2014-15", pdfUrl: "#" },
        { id: 'wr11', title: "Water Quality Report 2013-14", pdfUrl: "#" },
        { id: 'wr12', title: "Water Quality Report 2012-13", pdfUrl: "#" },
        { id: 'wr13', title: "Water Quality Report 2011-12", pdfUrl: "#" },
        { id: 'wr14', title: "Report on River Water Quality in Maharashtra 2005", pdfUrl: "#" },
        { id: 'wr15', title: "Report on River Water Quality in Maharashtra 2007 to 2011", pdfUrl: "#" }
    ];

    const specificRiverFallback = [
        { id: 'sr1', title: "Report On Mithi River Water Pollution And Recommendations For Its Control 2004", pdfUrl: "#" },
        { id: 'sr2', title: "Report on River Water Quality in Maharashtra 2005", pdfUrl: "#" },
        { id: 'sr3', title: "Assessment of Riverine fisheries and linking with water quality restoration programme-River Godavari in Maharashtra 2011", pdfUrl: "#" }
    ];

    const coastalEcologyFallback = [
        { id: 'ce1', title: "Assessment of impact of release of effluents on ecology of inshore and coastal areas of Maharashtra and their management 2018 Part A:(Main Report)", pdfUrl: "#" },
        { id: 'ce2', title: "Assessment of impact of release of effluents on ecology of inshore and coastal areas of Maharashtra and their management 2018 Part B:(Data)", pdfUrl: "#" },
        { id: 'ce3', title: "Monitoring of Marine & Estuarine Ecology of Maharashtra Executive Summery 2008", pdfUrl: "#" }
    ];

    const groundWaterFallback = [
        { id: 'gw1', title: "Ground water pollution around Industrial Clusters in MIDC areas of Dombivali, Navi Mumbai, Chembur, Mumbai, Tarapur, Thane district 2013.", pdfUrl: "#" },
        { id: 'gw2', title: "Ground water pollution around Industrial Clusters in MIDC areas of Aurangabad 2013", pdfUrl: "#" },
        { id: 'gw3', title: "Ground water pollution around Industrial Clusters in MIDC areas of Chandrapur 2010-11", pdfUrl: "#" },
        { id: 'gw4', title: "Ground water pollution around Industrial Clusters in MIDC areas of Nashik 2014", pdfUrl: "#" },
        { id: 'gw5', title: "Ground water pollution around Industrial Clusters in MIDC areas of Pimpari Chinchwad 2014", pdfUrl: "#" }
    ];

    const eWasteFallback = [
        { id: 'ew1', title: "Report on Assessment of Electronic Wastes in Mumbai-Pune Area 2007 (Part - 1)", pdfUrl: "#" },
        { id: 'ew2', title: "Report on Assessment of Electronic Wastes in Mumbai-Pune Area 2007 (Part - 2)", pdfUrl: "#" },
        { id: 'ew3', title: "Indian Scenario: Perspective of E-Waste Management", pdfUrl: "#" }
    ];

    const biomedicalFallback = [
        { id: 'bm1', title: "Report On Status Of Some Common Facilities For Collection, Treatment And Disposal Of Biomedical Waste In Maharashtra 2004", pdfUrl: "#" }
    ];

    const municipalSolidWasteFallback = [
        { id: 'msw1', title: "Status Of Muncipal Solid Waste Management in Muncipal Corpoaration (2013-2014) (Part - 1)", pdfUrl: "#" },
        { id: 'msw2', title: "Status Of Muncipal Solid Waste Management in Muncipal Corpoaration (2013-2014) (Part - 2)", pdfUrl: "#" }
    ];

    const stateOfEnvironmentFallback = [
        { id: 'soe1', title: "State of Environment Report for Maharashtra 2007", pdfUrl: "#" }
    ];

    const cityStatusFallback = [
        { id: 'cs1', title: "Report on Environmental Status Report of Pandharpur 2005", pdfUrl: "#" },
        { id: 'cs2', title: "Evaluation of Environmental Status Reports of Cities in Maharashtra 2009", pdfUrl: "#" },
        { id: 'cs_reg1', title: "Report on Environment Status of Region - Amravati", pdfUrl: "#" },
        { id: 'cs_reg2', title: "Report on Environment Status of Region - Aurangabad", pdfUrl: "#" },
        { id: 'cs_reg3', title: "Report on Environment Status of Region - Kalyan", pdfUrl: "#" },
        { id: 'cs_reg4', title: "Report on Environment Status of Region - Kolhapur", pdfUrl: "#" },
        { id: 'cs_reg5', title: "Report on Environment Status of Region - Mumbai", pdfUrl: "#" },
        { id: 'cs_reg6', title: "Report on Environment Status of Region - Nagpur", pdfUrl: "#" },
        { id: 'cs_reg7', title: "Report on Environment Status of Region - Nashik", pdfUrl: "#" },
        { id: 'cs_reg8', title: "Report on Environment Status of Region - NaviMumbai", pdfUrl: "#" },
        { id: 'cs_reg9', title: "Report on Environment Status of Region - Pune", pdfUrl: "#" },
        { id: 'cs_reg10', title: "Report on Environment Status of Region - Raigad", pdfUrl: "#" },
        { id: 'cs_reg11', title: "Report on Environment Status of Region - Thane", pdfUrl: "#" },
        { id: 'cs_mod1', title: "Model Report of Environmental Status Report (ESR) - Thane 2010", pdfUrl: "#" },
        { id: 'cs_mod2', title: "Model Report of Environmental Status Report (ESR) - Barshi 2008-09", pdfUrl: "#" }
    ];

    const vocStudiesFallback = [
        { id: 'voc1', title: "VOC Report of Patalganga by CPCB, 2014", pdfUrl: "#" },
        { id: 'voc2', title: "VOC Report of tarapur,navi mumbai,Dombivli, Chandrapur,aurangabad industrial Areas by CPCB, 2011", pdfUrl: "#" },
        { id: 'voc3', title: "VOC Report of Lote by CPCB, 2010", pdfUrl: "#" },
        { id: 'voc4', title: "VOC Report of Tarapur by CPCB, 2009", pdfUrl: "#" },
        { id: 'voc5', title: "VOC Report of Taloja and Mahad by CPCB", pdfUrl: "#" }
    ];

    // CMS data with fallback to hardcoded
    const airReportsData = toCms(ENV_QUALITY_ROUTES["Air"]).length > 0 ? toCms(ENV_QUALITY_ROUTES["Air"]) : airReportsFallback;
    const waterReportsData = toCms(ENV_QUALITY_ROUTES["Water"]).length > 0 ? toCms(ENV_QUALITY_ROUTES["Water"]) : waterReportsFallback;
    const specificRiverData = toCms(ENV_QUALITY_ROUTES["Specific River"]).length > 0 ? toCms(ENV_QUALITY_ROUTES["Specific River"]) : specificRiverFallback;
    const coastalEcologyData = toCms(ENV_QUALITY_ROUTES["Coastal Ecology"]).length > 0 ? toCms(ENV_QUALITY_ROUTES["Coastal Ecology"]) : coastalEcologyFallback;
    const groundWaterData = toCms(ENV_QUALITY_ROUTES["Ground Water"]).length > 0 ? toCms(ENV_QUALITY_ROUTES["Ground Water"]) : groundWaterFallback;
    const eWasteData = toCms(ENV_QUALITY_ROUTES["E-Waste"]).length > 0 ? toCms(ENV_QUALITY_ROUTES["E-Waste"]) : eWasteFallback;
    const biomedicalData = toCms(ENV_QUALITY_ROUTES["Biomedical"]).length > 0 ? toCms(ENV_QUALITY_ROUTES["Biomedical"]) : biomedicalFallback;
    const municipalSolidWasteData = toCms(ENV_QUALITY_ROUTES["Municipal Solid Waste"]).length > 0 ? toCms(ENV_QUALITY_ROUTES["Municipal Solid Waste"]) : municipalSolidWasteFallback;
    const stateOfEnvironmentData = toCms(ENV_QUALITY_ROUTES["State of Environment Report"]).length > 0 ? toCms(ENV_QUALITY_ROUTES["State of Environment Report"]) : stateOfEnvironmentFallback;
    const cityStatusData = toCms(ENV_QUALITY_ROUTES["City Status"]).length > 0 ? toCms(ENV_QUALITY_ROUTES["City Status"]) : cityStatusFallback;
    const vocStudiesData = toCms(ENV_QUALITY_ROUTES["Voc Studies"]).length > 0 ? toCms(ENV_QUALITY_ROUTES["Voc Studies"]) : vocStudiesFallback;

    const panchgangaLink = { text: "Monitoring of Panchganga River Water Quality at Kolhapur 2006", link: "/reports-documents/monitoring-panchganga" };

    // Hardcoded data for other sections
    const successStoriesData = [
        { id: 'ss1', title: "Marine Debris Cleanup Drive at Malvan to restore Sindhudurg's marine zones.", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Success%20Stories/Marine%20Debris%20Cleanup%20Drive%20at%20Malvan%20to%20restore%20Sindhudurg%E2%80%99s%20marine%20zones.pdf" },
        { id: 'ss2', title: "DOMESTIC WASTE WATER REUSE PROJECT AT NAGPUR By MAHAGENCO- NAGPUR MUNICIPAL CORPORATION TO APPLY WATER FOR (3x660 MW) KORADI THERMAL POWER PLANT", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Success%20Stories/DOMESTIC%20WASTE%20WATER%20REUSE%20PROJECT%20AT%20NAGPUR%20By%20MAHAGENCO-%20NAGPUR%20MUNICIPAL%20CORPORATION%20TO%20APPLY%20WATER%20FOR%20(3X660%20MW)%20KORADI%20THERMAL%20POWER%20PLANT.pdf" },
        { id: 'ss3', title: "Sewage Treatment Plant at RCF Trombay unit to Treat Sewage of Mumbai City", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Success%20Stories/Sewage%20Treatment%20Plant%20at%20RCF%20Trombay%20unit%20to%20Treat%20Sewage%20of%20Mumbai%20City.pdf" },
        { id: 'ss4', title: "Fugitive Emissions Control during Coal Handling and Transportation Activities", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Success%20Stories/Fugitive%20Emissions%20Control%20during%20Coal%20Handling%20and%20Transportation%20Activities.pdf" }
    ];

    const pollutedRiverStretchesData = [
        { id: 'cpr1', title: "Bima river", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Comprehensive%20Study%20Reports%20of%20Polluted%20River%20Streches/Bima%20river.pdf" },
        { id: 'cpr2', title: "Godavari", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Comprehensive%20Study%20Reports%20of%20Polluted%20River%20Streches/Godavari.pdf" },
        { id: 'cpr3', title: "Girna", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Comprehensive%20Study%20Reports%20of%20Polluted%20River%20Streches/Girna.pdf" },
        { id: 'cpr4', title: "Tapi", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Comprehensive%20Study%20Reports%20of%20Polluted%20River%20Streches/Tapi.pdf" },
        { id: 'cpr5', title: "Kundalika", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Comprehensive%20Study%20Reports%20of%20Polluted%20River%20Streches/Kundalika.pdf" },
        { id: 'cpr6', title: "Krishna", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Comprehensive%20Study%20Reports%20of%20Polluted%20River%20Streches/Krishna.pdf" },
        { id: 'cpr7', title: "Koyna", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Comprehensive%20Study%20Reports%20of%20Polluted%20River%20Streches/Koyna.pdf" },
        { id: 'cpr8', title: "Ulhas", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Comprehensive%20Study%20Reports%20of%20Polluted%20River%20Streches/Ulhas.pdf" },
        { id: 'cpr9', title: "Mithi River", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Comprehensive%20Study%20Reports%20of%20Polluted%20River%20Streches/Mithi%20River.pdf" }
    ];

    const workshopsTrainingData = [
        { id: 'wt1', title: "Workshop for Mass Awareness on implementation of Batteries (Management & Handling) Rules,2001 -Year 2009", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Workshops_Training/Workshop%20for%20Mass%20Awareness%20on%20implementation%20of%20Batteries%20(Management%20&%20Handling)%20Rules,2001%20-Year%202009.pdf" },
        { id: 'wt2', title: "Report on Consent Awareness Camp held on March ,2011 at TTC & Taloja Industrial Area on the concept of \"MPCB Aaplya Dari\":-2011", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Workshops_Training/Report%20on%20Consent%20Awareness%20Camp%20held%20on%20March%20,2011%20at%20TTC%20&%20Taloja%20Industrial%20Area%20on%20the%20concept%20of%20_MPCB%20Aaplya%20Dari_.-2011.pdf" },
        { id: 'wt3', title: "Training Workshop for preparation of City Environmental Status Report (ESR) to Urban Local Bodies\" held on 9th & 10th September, 2009", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Workshops_Training/Training%20Workshop%20for%20preparation%20of%20City%20Environmental%20Status%20Report%20(ESR)%20to%20Urban%20Local%20Bodies_%20held%20on%209th%20&%2010th%20September,%202009.pdf" }
    ];

    const envImprovementTopData = [
        { id: 'eia1', title: "Focus Action Plan for VOC pollution control in Mahul, Ambapada and Chembur area, Mumbai", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Focus%20Action%20Plan%20for%20VOC%20pollution%20control%20in%20Mahul,%20Ambapada%20and%20Chembur%20area,%20Mumbai.pdf" },
        { id: 'eia2', title: "Comprehensive Action Plan for control of air pollution in Mahul, Ambapada and Chembur areas in compliance of NGT(WZ)'s order dtd. 18/12/2015 in application No. 40/2014(WZ).", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/COMPRE~1.PDF" }
    ];

    const envImprovementAirData = [
        { id: 'eia_air1', title: "Control of Air Pollution at Solapur 2004 (Part - 1)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Air%20Quality/Control%20of%20Air%20Pollution%20at%20Solapur%202004/Part%20-%201.pdf" },
        { id: 'eia_air2', title: "Control of Air Pollution at Solapur 2004 (Part - 2)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Air%20Quality/Control%20of%20Air%20Pollution%20at%20Solapur%202004/Part%20-%202.pdf" },
        { id: 'eia_air3', title: "Control of Air Pollution at Pune 2004 (Part - 1)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Air%20Quality/Control%20of%20Air%20Pollution%20at%20Pune%202004/Part%20-%201.pdf" },
        { id: 'eia_air4', title: "Control of Air Pollution at Pune 2004 (Part - 2)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Air%20Quality/Control%20of%20Air%20Pollution%20at%20Pune%202004/Part%20-%202.pdf" },
        { id: 'eia_air5', title: "Control of Air Pollution at Chandrapur District 2006 (Part - 1)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Air%20Quality/Control%20of%20Air%20Pollution%20at%20Chandrapur%20District%202006/Part%20-%201.pdf" },
        { id: 'eia_air6', title: "Control of Air Pollution at Chandrapur District 2006 (Part - 2)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Air%20Quality/Control%20of%20Air%20Pollution%20at%20Chandrapur%20District%202006/Part%20-%202.pdf" }
    ];

    const envImprovementRiverData = [
        { id: 'eia_riv1', title: "Control of Pollution at Kolhapur 2006", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/River%20Quality/Control%20of%20Pollution%20at%20Kolhapur%202006.pdf" },
        { id: 'eia_riv2', title: "Bhima River Pollution Control Action Plan 2010", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/River%20Quality/Bhima%20River%20Pollution%20Control%20Action%20Plan%202010.pdf" },
        { id: 'eia_riv3', title: "Nag River Basin Action Plan 2011", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/River%20Quality/Nag%20River%20Basin%20Action%20Plan%202011.pdf" },
        { id: 'eia_riv4', title: "Erai and Zarpat River Action Plan", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/River%20Quality/Erai%20and%20Zarpat%20River%20Action%20Plan.pdf" }
    ];

    const aalndiData = [
        { id: 'al1', title: "Conceptual Plan", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Religious%20Places%20Aalndi%202005/Conceptual%20Plan.pdf" },
        { id: 'al2', title: "Feasibility Report", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Religious%20Places%20Aalndi%202005/Feasibility%20Report.pdf" },
        { id: 'al3', title: "Presentation (Part - 1)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Religious%20Places%20Aalndi%202005/Presentation/Part%20-%201.pdf" },
        { id: 'al4', title: "Presentation (Part - 2)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Religious%20Places%20Aalndi%202005/Presentation/Part%20-%202.pdf" },
        { id: 'al5', title: "Presentation (Part - 3)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Religious%20Places%20Aalndi%202005/Presentation/Part%20-%203.pdf" },
        { id: 'al6', title: "Presentation (Part - 4)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Religious%20Places%20Aalndi%202005/Presentation/Part%20-%204.pdf" },
        { id: 'al7', title: "Presentation (Part - 5)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Religious%20Places%20Aalndi%202005/Presentation/Part%20-%205.pdf" },
        { id: 'al8', title: "Presentation (Part - 6)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Religious%20Places%20Aalndi%202005/Presentation/Part%20-%206.pdf" }
    ];

    const shirdiData = [
        { id: 'sh1', title: "Conceptual Plan", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Shirdi%202005/Conceptual%20Plan.pdf" },
        { id: 'sh2', title: "Feasibility Report", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Shirdi%202005/Feasibility%20Report.pdf" },
        { id: 'sh3', title: "Presentation (Part - 1)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Shirdi%202005/Presentation/Part%20-%201.pdf" },
        { id: 'sh4', title: "Presentation (Part - 2)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Shirdi%202005/Presentation/Part%20-%202.pdf" }
    ];

    const shaniData = [
        { id: 'shan1', title: "Feasibility Report", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Shani%20Shinganapur%202005/Feasibility%20Report.pdf" },
        { id: 'shan2', title: "Presentation (Part - 1)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Shani%20Shinganapur%202005/Presentation/Part%20-%201.pdf" },
        { id: 'shan3', title: "Presentation (Part - 2)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Shani%20Shinganapur%202005/Presentation/Part%20-%202.pdf" },
        { id: 'shan4', title: "Presentation (Part - 3)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Shani%20Shinganapur%202005/Presentation/Part%20-%203.pdf" }
    ];

    const guidelinesData1 = [
        { id: 'gl1', title: "GR of Environment Department GoM Regarding Guidelines for Immersion of Plaster of Paris (POP) Idols dtd 01 Aug 2025", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/GR%20of%20Environment%20Department%20GoM%20Regarding%20Guidelines%20for%20Immersion%20of%20Plaster%20of%20Paris%20(POP)%20Idols%20dtd%2001%20Aug%202025.pdf" },
        { id: 'gl2', title: "Guidelines on Environmental Management of C&D Waste Management in India -Draft 2017", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20on%20Environmental%20Management%20of%20C&D%20Waste%20Management%20in%20India%20-Draft%202017.pdf" },
        { id: 'gl3', title: "CPCB Guidlines for Idol Immersion", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/CPCB%20Guidlines%20for%20Idol%20Immersion.pdf" },
        { id: 'gl4', title: "Guidelines for Online continuous monitoring system for effluents", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20for%20Online%20continuous%20monitoring%20system%20for%20effluents.pdf" },
        { id: 'gl5', title: "Paryavaran Kavach(Guidance Manual on Environment Compliances in Maharashtra 2014) - Cover Page", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Cover%20Page.pdf" },
        { id: 'gl6', title: "Paryavaran Kavach(Guidance Manual on Environment Compliances in Maharashtra 2014) - Booklet", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Booklet.pdf" },
        { id: 'gl7', title: "Gudelines for Imersion of Ganesh Idols 2013", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Gudelines%20for%20Imersion%20of%20Ganesh%20Idols%202013.pdf" },
        { id: 'gl8', title: "Guidelines for Management & Handling of Spent Mycelium from Bulk Drug Industry", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20for%20Management%20&%20Handling%20of%20Spent%20Mycelium%20from%20Bulk%20Drug%20Industry.pdf" },
        { id: 'gl9', title: "Guidelines for operation & maintenance of Effluent Treatment Plants", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20for%20operation%20&%20maintenance%20of%20Effluent%20Treatment%20Plants.pdf" },
        { id: 'gl11', title: "Guidelines for Citizens for Management of Municipal Solid Waste", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20for%20Citizens%20for%20Management%20of%20Municipal%20Solid%20Waste.pdf" },
    ];

    const guidelinesBMWData = [
        { id: 'gl_bmw1', title: "Suggested Code of Conduct for Environment Friendly Immersion of Idols", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20for%20Common%20BMW%20Treatments%20Facility/Suggested%20Code%20of%20Conduct%20for%20Environment%20Friendly%20Immersion%20of%20Idols.pdf" },
        { id: 'gl_bmw2', title: "Environmental Sound Operations for Stone Quarries", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20for%20Common%20BMW%20Treatments%20Facility/Environmental%20Sound%20Operations%20for%20Stone%20Quarries.pdf" },
        { id: 'gl_bmw3', title: "Draft Guidelines for Regulation of Tyre Retreading Activities in the State of Maharashtra (Notification)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20for%20Common%20BMW%20Treatments%20Facility/Draft%20Guidelines%20for%20Regulation%20of%20Tyre%20Retreading%20Activities%20in%20the%20State%20of%20Maharashtra%20(Notification).pdf" },
        { id: 'gl_bmw4', title: "Draft Guidlines of CPCB for In-use Generator Sets for Noise and Emissions", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20for%20Common%20BMW%20Treatments%20Facility/Draft%20Guidlines%20of%20CPCB%20for%20In-use%20Generator%20Sets%20for%20Noise%20and%20Emissions.pdf" }
    ];

    const guidelinesHazardousData = [
        { id: 'gl_hw1', title: "Hazardous Waste Incinerator", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20For%20Hazardous%20Wastes%20Management/Hazardous%20Waste%20Incinerator.pdf" },
        { id: 'gl_hw2', title: "National Policy of Hazardous Waste", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20For%20Hazardous%20Wastes%20Management/National%20Policy%20of%20Hazardous%20Waste.pdf" },
        { id: 'gl_hw3', title: "Pre-Requisites for Hazardous Waste Authorization", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20For%20Hazardous%20Wastes%20Management/Pre-Requisites%20for%20Hazardous%20Waste%20Authorization.pdf" },
        { id: 'gl_hw4', title: "Upkeep of disposal facilities", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20For%20Hazardous%20Wastes%20Management/Upkeep%20of%20disposal%20facilities.pdf" },
        { id: 'gl_hw5', title: "Guidelines for conducting environmental Impact assessment _ Site selection for common HW management facility", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20For%20Hazardous%20Wastes%20Management/Guidelines%20for%20conducting%20environmental%20Impact%20assessment%20_%20Site%20selection%20for%20common%20HW%20management%20facility.pdf" },
        { id: 'gl_hw6', title: "Guidelines for setting up of operating facility HW management", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20For%20Hazardous%20Wastes%20Management/Guidelines%20for%20setting%20up%20of%20operating%20facility%20HW%20management.pdf" },
        { id: 'gl_hw7', title: "Guidelines for Transportations of Hazardous Waste", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/Environmental%20Improvement%20and%20Action%20Plans/Guidelines/Guidelines%20For%20Hazardous%20Wastes%20Management/Guidelines%20for%20Transportations%20of%20Hazardous%20Waste.pdf" }
    ];

    const eBulletinData = [
        { id: 'eb0',  title: "MPCB E-Bulletin for August 2023",    color: budgetColors[0  % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20August%202023.pdf" },
        { id: 'eb1',  title: "MPCB E-Bulletin for July 2023",      color: budgetColors[1  % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20July%202023.pdf" },
        { id: 'eb2',  title: "MPCB E-Bulletin for June 2023",      color: budgetColors[2  % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20June%202023.pdf" },
        { id: 'eb3',  title: "MPCB E-Bulletin for May 2023",       color: budgetColors[3  % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20May%202023.pdf" },
        { id: 'eb4',  title: "MPCB E-Bulletin for April 2023",     color: budgetColors[4  % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20April%202023.pdf" },
        { id: 'eb5',  title: "MPCB E-Bulletin for March 2023",     color: budgetColors[5  % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20March%202023.pdf" },
        { id: 'eb6',  title: "MPCB E-Bulletin for February 2023",  color: budgetColors[6  % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20February%202023.pdf" },
        { id: 'eb7',  title: "MPCB E-Bulletin for January 2023",   color: budgetColors[7  % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20January%202023.pdf" },
        { id: 'eb8',  title: "MPCB E-Bulletin for December 2022",  color: budgetColors[8  % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20December%202022.pdf" },
        { id: 'eb9',  title: "MPCB E-Bulletin for November 2022",  color: budgetColors[9  % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20November%202022.pdf" },
        { id: 'eb10', title: "MPCB E-Bulletin for October 2022",   color: budgetColors[10 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20October%202022.pdf" },
        { id: 'eb11', title: "MPCB E-Bulletin for September 2022", color: budgetColors[11 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20September%202022.pdf" },
        { id: 'eb12', title: "MPCB E-Bulletin for August 2022",    color: budgetColors[12 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20August%202022.pdf" },
        { id: 'eb13', title: "MPCB E-Bulletin for July 2022",      color: budgetColors[13 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20July%202022.pdf" },
        { id: 'eb14', title: "MPCB E-Bulletin for June 2022",      color: budgetColors[14 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20June%202022.pdf" },
        { id: 'eb15', title: "MPCB E-Bulletin for May 2022",       color: budgetColors[15 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20May%202022.pdf" },
        { id: 'eb16', title: "MPCB E-Bulletin for April 2022",     color: budgetColors[16 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20April%202022.pdf" },
        { id: 'eb17', title: "MPCB E-Bulletin for March 2022",     color: budgetColors[17 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20March%202022.pdf" },
        { id: 'eb18', title: "MPCB E-Bulletin for February 2022",  color: budgetColors[18 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20February%202022.pdf" },
        { id: 'eb19', title: "MPCB E-Bulletin for January 2022",   color: budgetColors[19 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20January%202022.pdf" },
        { id: 'eb20', title: "MPCB E-Bulletin for December 2021",  color: budgetColors[20 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20December%202021.pdf" },
        { id: 'eb21', title: "MPCB E-Bulletin for November 2021",  color: budgetColors[21 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20November%202021.pdf" },
        { id: 'eb22', title: "MPCB E-Bulletin for October 2021",   color: budgetColors[22 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20October%202021.pdf" },
        { id: 'eb23', title: "MPCB E-Bulletin for September 2021", color: budgetColors[23 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20September%202021.pdf" },
        { id: 'eb24', title: "MPCB E-Bulletin for October 2020",   color: budgetColors[24 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20October%202020.pdf" },
        { id: 'eb25', title: "MPCB E-Bulletin for June 2020",      color: budgetColors[25 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20June%202020.pdf" },
        { id: 'eb26', title: "MPCB E-Bulletin for January 2020",   color: budgetColors[26 % budgetColors.length], pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Reports_Documents/E%20bulletin/MPCB%20E-Bulletin%20for%20January%202020.pdf" },
    ];

    return (
        <div className="font-family-helvetica">
            {/* Top Banner Section */}
            <section className="w-full flex justify-center bg-white">
                <div className="w-full max-w-[1282px] px-4">
                    <div className="relative w-full h-[200px] md:h-[280px] rounded-t-[24px] md:rounded-t-[48px] overflow-hidden">
                        <div
                            className="absolute inset-0 z-0 bg-cover bg-center"
                            style={{ backgroundImage: `url(${standingorders})` }}
                        />
                        <div
                            className="absolute inset-0 z-10 bg-cover bg-center blur-sm scale-105"
                            style={{
                                backgroundImage: `url(${standingorders})`,
                                WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 70%)',
                                maskImage: 'linear-gradient(to bottom, black 0%, transparent 70%)'
                            }}
                        />
                        <div className="absolute inset-0 z-20 bg-linear-to-b from-[#00A3FF]/30 via-[#00A3FF]/60 to-white" />

                        <div className="relative z-30 flex flex-col items-center justify-center h-full text-center px-4 md:px-6 mt-[-30px]">
                            <h1 className="text-[28px] md:text-[40px] font-bold text-[#000000] tracking-tight leading-none mb-8">
                                Reports / Documents
                            </h1>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 h-10 bg-linear-to-t from-white to-transparent z-40" />
                    </div>
                </div>
            </section>

            {/* Main Content with Sidebar */}
            <section className="w-full flex justify-center bg-white py-12">
                <div className="w-full max-w-[1282px] px-4">
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                        {/* Left Sidebar */}
                        <div className="w-full lg:w-[320px] flex-shrink-0">
                            <div className="flex flex-col gap-4">
                                {sidebarTabs.map((tab: any) => {
                                    const isDropdown = typeof tab === 'object';
                                    const tabName = isDropdown ? tab.title : tab;
                                    const isActive = selectedTab === tabName || (isDropdown && tab.subItems.includes(selectedTab));
                                    const isExpanded = expandedTab === tabName;

                                    return (
                                        <div key={tabName} className="flex flex-col">
                                            <div
                                                onClick={() => handleTabClick(tab, isDropdown)}
                                                className={`flex items-center justify-between px-6 py-5 rounded-[20px] shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] cursor-pointer transition-all duration-200
                                                    ${isActive
                                                        ? 'border-2 border-[#00A3FF] bg-[#00A3FF]/5'
                                                        : 'border border-gray-300 hover:border-[#00A3FF] hover:text-[#00A3FF]'
                                                    }`}
                                            >
                                                <span className={`text-[14px] font-normal transition-colors duration-200 ${isActive ? 'text-[#00A3FF] font-medium' : 'text-gray-800'}`}>
                                                    {tabName}
                                                </span>
                                                {isDropdown && (
                                                    <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-[#00A3FF]' : 'text-gray-400'}`} />
                                                )}
                                            </div>

                                            {/* Dropdown Content */}
                                            {isDropdown && (
                                                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-[1000px] opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                                                    <div className="flex flex-col gap-1 pl-4">
                                                        {tab.subItems.map((subItem: string) => (
                                                            <div
                                                                key={subItem}
                                                                onClick={() => {
                                                                    setSelectedTab(subItem);
                                                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                                                }}
                                                                className={`px-5 py-3 rounded-[15px] cursor-pointer text-[13px] transition-all duration-200 flex items-center gap-2
                                                                    ${selectedTab === subItem
                                                                        ? 'bg-blue-50 text-[#0085E2] font-medium pl-6'
                                                                        : 'text-gray-600 hover:text-[#0085E2] hover:bg-gray-50'
                                                                    }`}
                                                            >
                                                                {selectedTab === subItem && <div className="w-1.5 h-1.5 rounded-full bg-[#0085E2]" />}
                                                                {subItem}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Right Content Area */}
                        <div className="flex-1">
                            <div className="rounded-[24px] p-4 md:p-8 min-h-[400px]">
                                <h2 className="text-[20px] md:text-[24px] font-semibold text-gray-800 mb-6 uppercase border-b border-gray-200 pb-4 tracking-wide">
                                    {selectedTab}
                                </h2>

                                {selectedTab === "Success Stories" ? (
                                    <PaginatedSection documents={successStoriesData} />
                                ) : selectedTab === "Air" ? (
                                    <PaginatedSection documents={airReportsData} />
                                ) : selectedTab === "Water" ? (
                                    <PaginatedSection documents={waterReportsData} />
                                ) : selectedTab === "Specific River" ? (
                                    <div className="flex flex-col gap-8">
                                        <a
                                            href={panchgangaLink.link}
                                            className="group flex items-center justify-between p-5 rounded-2xl border border-gray-200 bg-white hover:border-[#0085E2] hover:shadow-md transition-all duration-300 cursor-pointer"
                                        >
                                            <span className="text-[16px] font-medium text-gray-800 group-hover:text-[#0085E2] transition-colors">
                                                {panchgangaLink.text}
                                            </span>
                                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-[#0085E2] transition-colors">
                                                <ChevronRight className="w-5 h-5 text-[#0085E2] group-hover:text-white transition-colors" />
                                            </div>
                                        </a>
                                        <PaginatedSection documents={specificRiverData} />
                                    </div>
                                ) : selectedTab === "Coastal Ecology" ? (
                                    <PaginatedSection documents={coastalEcologyData} />
                                ) : selectedTab === "Ground Water" ? (
                                    <PaginatedSection documents={groundWaterData} />
                                ) : selectedTab === "E-Waste" ? (
                                    <PaginatedSection documents={eWasteData} />
                                ) : selectedTab === "Biomedical" ? (
                                    <PaginatedSection documents={biomedicalData} />
                                ) : selectedTab === "Municipal Solid Waste" ? (
                                    <PaginatedSection documents={municipalSolidWasteData} />
                                ) : selectedTab === "State of Environment Report" ? (
                                    <PaginatedSection documents={stateOfEnvironmentData} />
                                ) : selectedTab === "City Status" ? (
                                    <PaginatedSection documents={cityStatusData} />
                                ) : selectedTab === "Voc Studies" ? (
                                    <PaginatedSection documents={vocStudiesData} />
                                ) : selectedTab === "Comprehensive Study Reports of Polluted River Streches" ? (
                                    <PaginatedSection documents={pollutedRiverStretchesData} />
                                ) : selectedTab === "Workshops/Training" ? (
                                    <PaginatedSection documents={workshopsTrainingData} />
                                ) : selectedTab === "Environmental Improvement and Action Plans" ? (
                                    <div className="flex flex-col gap-8">
                                        <PaginatedSection documents={envImprovementTopData} />

                                        <div>
                                            <h3 className="text-[18px] font-bold text-gray-800 mb-4 pb-2 border-b border-gray-100">
                                                Air Quality
                                            </h3>
                                            <PaginatedSection documents={envImprovementAirData} />
                                        </div>

                                        <div>
                                            <h3 className="text-[18px] font-bold text-gray-800 mb-4 pb-2 border-b border-gray-100">
                                                River Quality
                                            </h3>
                                            <PaginatedSection documents={envImprovementRiverData} />
                                        </div>

                                        <div>
                                            <h3 className="text-[20px] font-extrabold text-gray-900 mb-6 uppercase border-b border-gray-200 pb-4">
                                                Religious Places
                                            </h3>
                                            <div className="flex flex-col gap-8">
                                                <div>
                                                    <h4 className="text-[16px] font-bold text-gray-800 mb-4">Aalndi 2005</h4>
                                                    <PaginatedSection documents={aalndiData} />
                                                </div>
                                                <div>
                                                    <h4 className="text-[16px] font-bold text-gray-800 mb-4">Shirdi 2005</h4>
                                                    <PaginatedSection documents={shirdiData} />
                                                </div>
                                                <div>
                                                    <h4 className="text-[16px] font-bold text-gray-800 mb-4">Shani Shinganapur 2005</h4>
                                                    <PaginatedSection documents={shaniData} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : selectedTab === "Guidelines" ? (
                                    <div className="flex flex-col gap-8">
                                        <PaginatedSection documents={guidelinesData1} />
                                        <div>
                                            <h3 className="text-[18px] font-bold text-gray-800 mb-4 pb-2 border-b border-gray-100">
                                                Guidelines for Common BMW Treatments Facility
                                            </h3>
                                            <PaginatedSection documents={guidelinesBMWData} />
                                        </div>
                                        <div>
                                            <h3 className="text-[18px] font-bold text-gray-800 mb-4 pb-2 border-b border-gray-100">
                                                Guidelines for Hazardous Waste Management
                                            </h3>
                                            <PaginatedSection documents={guidelinesHazardousData} />
                                        </div>
                                    </div>
                                ) : selectedTab === "E bulletin" ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                                        {eBulletinData.map((item) => (
                                            <EBulletinCard key={item.id} title={item.title} color={item.color} pdfUrl={item.pdfUrl} />
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-[14px] text-gray-700 leading-relaxed">
                                        <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 flex flex-col items-center justify-center min-h-[200px] text-center">
                                            <p className="text-gray-500 italic">Content for "{selectedTab}" will be displayed here.</p>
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

export default ReportsDocuments;
