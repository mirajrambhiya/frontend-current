import { useState, useEffect } from "react";
import AboutUsBanner from "../AboutUs";
import Banner from "../navbanner-aboutus";
const mpcblogo = "/assets/mpcblogo.png";

const CMS_BACKEND_URL =
  import.meta.env.VITE_CMS_BACKEND_URL || "http://localhost:3001";

// 9 colors that cycle for annual report cards
const reportColors = [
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

interface AnnualReportPdf {
  id: string;
  fiscalYear: string;
  name: string | null;
  originalName: string;
  azureUrl: string;
  description: string | null;
  fileSize: string | null;
  uploadedAt: string;
}

// Generate annual report years from 2002-03 to 2025-26 (most recent first)
const generateReportCards = () => {
  const startYear = 2002;
  const endYear = 2025;
  const cards = [];

  for (let year = endYear; year >= startYear; year--) {
    const yearString = `${year}-${(year + 1).toString().slice(-2)}`;
    const colorIndex = (endYear - year) % reportColors.length;
    cards.push({
      id: year,
      year: yearString,
      color: reportColors[colorIndex],
    });
  }

  return cards;
};

const reportCards = generateReportCards();

// Open PDF in Google Docs Viewer
const openPdfViewer = (url: string) => {
  const viewerUrl = `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`;
  window.open(viewerUrl, "_blank");
};

// Annual Report Card component
const ReportCard = ({
  year,
  color,
  pdfUrl,
  hasPdf,
}: {
  year: string;
  color: string;
  pdfUrl?: string;
  hasPdf: boolean;
}) => {
  const isLight = color === "bg-gray-100";
  const textColor = isLight ? "text-gray-700" : "text-white/90";
  const borderColor = isLight ? "border-green-500" : "border-yellow-400";

  const handleClick = () => {
    if (hasPdf && pdfUrl) {
      openPdfViewer(pdfUrl);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`${color} ${borderColor} border-4 rounded-2xl p-6 flex flex-col items-center justify-between h-[310px] w-[262px] transition-all duration-200 ${
        hasPdf
          ? "cursor-pointer hover:shadow-lg hover:scale-[1.02]"
          : "opacity-60 cursor-not-allowed"
      }`}
      title={hasPdf ? "Click to view PDF" : "PDF not available"}
    >
      {/* Header */}
      <p
        className={`text-[12px] font-semibold ${textColor} text-center tracking-wide`}
      >
        MAHARASHTRA POLLUTION CONTROL BOARD
      </p>

      {/* Emblem */}
      <div
        className={`${textColor} w-16 h-16 flex items-center justify-center`}
      >
        <img
          src={mpcblogo}
          alt="MPCB Logo"
          className="w-full h-full"
          loading="lazy"
        />
      </div>

      {/* Annual Report Year */}
      <div className={`text-center ${textColor}`}>
        <p className="text-[11px] font-medium">ANNUAL REPORT</p>
        <p className="text-[13px] font-bold">{year}</p>
        {hasPdf && <p className="text-[10px] mt-1 opacity-75">Click to view</p>}
      </div>
    </div>
  );
};

function AnnualReport() {
  const [annualReportPdfs, setAnnualReportPdfs] = useState<AnnualReportPdf[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Create a map of fiscal year to PDF URL for quick lookup
  const pdfUrlMap = new Map<string, string>();
  annualReportPdfs.forEach((pdf) => {
    pdfUrlMap.set(pdf.fiscalYear, pdf.azureUrl);
  });

  useEffect(() => {
    const fetchAnnualReportPdfs = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`${CMS_BACKEND_URL}/annual-report-pdfs`);

        if (!response.ok) {
          throw new Error("Failed to fetch annual report PDFs");
        }

        const data = await response.json();
        setAnnualReportPdfs(data.annualReportPdfs || []);
      } catch (err) {
        console.error("Error fetching annual report PDFs:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load annual report PDFs"
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnnualReportPdfs();
  }, []);

  return (
    <div>
      <AboutUsBanner />
      <Banner bannerSection="annualreport" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 md:py-8 font-family-helvetica">
        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6 md:mb-8">
          Annual Report
        </h1>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {/* Annual Report Cards Grid */}
        {!isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 place-items-center">
            {reportCards.map((card) => {
              const pdfUrl = pdfUrlMap.get(card.year);
              return (
                <ReportCard
                  key={card.id}
                  year={card.year}
                  color={card.color}
                  pdfUrl={pdfUrl}
                  hasPdf={!!pdfUrl}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default AnnualReport;
