import { useEffect, useState } from "react";
import { FileText, Loader2, ExternalLink, Download } from "lucide-react";

interface PdfItem {
  id: string;
  originalName: string;
  name: string | null;
  azureUrl: string;
  routePath: string;
  description: string | null;
  department: string | null;
  documentDate: string | null;
  fileSize: string;
  uploadedAt: string;
}

interface PdfDisplayProps {
  routePath: string;
  title?: string;
  showDescription?: boolean;
  className?: string;
}

const CMS_BACKEND_URL =
  import.meta.env.VITE_CMS_BACKEND_URL || "http://localhost:3001";

// Helper function to open PDF in viewer
function openPdfViewer(url: string) {
  // Use Google Docs viewer to display PDF inline in browser
  const viewerUrl = `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`;
  window.open(viewerUrl, "_blank", "noopener,noreferrer");
}

// Helper function to download PDF
async function downloadPdf(url: string, fileName: string) {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = fileName.endsWith(".pdf") ? fileName : `${fileName}.pdf`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(blobUrl);
    document.body.removeChild(a);
  } catch (error) {
    console.error("Download failed:", error);
    window.open(url, "_blank");
  }
}

export function PdfDisplay({
  routePath,
  title = "Related Documents",
  showDescription = true,
  className = "",
}: PdfDisplayProps) {
  const [pdfs, setPdfs] = useState<PdfItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPdfs = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(
          `${CMS_BACKEND_URL}/pdfs?routePath=${encodeURIComponent(routePath)}&limit=500`
        );

        if (!response.ok) {
          if (response.status === 404) {
            setPdfs([]);
            return;
          }
          throw new Error("Failed to fetch PDFs");
        }

        const data = await response.json();
        setPdfs(data.pdfs || []);
      } catch (err) {
        console.error("Error fetching PDFs:", err);
        setError("Failed to load documents");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPdfs();
  }, [routePath]);

  if (isLoading) {
    return (
      <div className={`flex items-center justify-center py-8 ${className}`}>
        <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
        <span className="ml-2 text-sm text-gray-500">Loading documents...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`text-sm text-red-500 py-4 ${className}`}>{error}</div>
    );
  }

  if (pdfs.length === 0) {
    return null; // Don't show anything if no PDFs
  }

  return (
    <div className={`bg-gray-50 rounded-lg p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-3">
        {pdfs.map((pdf) => (
          <div
            key={pdf.id}
            className="flex items-center gap-3 p-3 bg-white rounded-md border border-gray-200 hover:border-blue-400 hover:shadow-sm transition-all group"
          >
            <FileText className="h-5 w-5 text-red-500 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate group-hover:text-blue-600">
                {pdf.name || pdf.originalName}
              </p>
              {showDescription && pdf.description && (
                <p className="text-xs text-gray-500 mt-0.5">
                  {pdf.description}
                </p>
              )}
              <p className="text-xs text-gray-400 mt-0.5">
                Size: {pdf.fileSize}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => openPdfViewer(pdf.azureUrl)}
                className="p-1.5 text-gray-400 hover:text-blue-500 transition-colors"
                title="View PDF"
              >
                <ExternalLink className="h-4 w-4" />
              </button>
              <button
                onClick={() =>
                  downloadPdf(pdf.azureUrl, pdf.name || pdf.originalName)
                }
                className="p-1.5 text-gray-400 hover:text-blue-500 transition-colors"
                title="Download PDF"
              >
                <Download className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Fetch PDFs by exact route path match.
 */
export function usePdfs(routePath: string) {
  const [pdfs, setPdfs] = useState<PdfItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPdfs = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(
          `${CMS_BACKEND_URL}/pdfs?routePath=${encodeURIComponent(routePath)}&limit=500`
        );

        if (!response.ok) {
          if (response.status === 404) {
            setPdfs([]);
            return;
          }
          throw new Error("Failed to fetch PDFs");
        }

        const data = await response.json();
        setPdfs(data.pdfs || []);
      } catch (err) {
        console.error("Error fetching PDFs:", err);
        setError(err instanceof Error ? err.message : "Failed to load PDFs");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPdfs();
  }, [routePath]);

  return { pdfs, isLoading, error };
}

/**
 * Fetch PDFs by route path prefix — returns all PDFs whose routePath starts
 * with the given prefix. Used by "All" aggregation views in sidebars.
 */
export function usePdfsByPrefix(routePathPrefix: string) {
  const [pdfs, setPdfs] = useState<PdfItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPdfs = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(
          `${CMS_BACKEND_URL}/pdfs?routePathPrefix=${encodeURIComponent(routePathPrefix)}&limit=100`
        );

        if (!response.ok) {
          if (response.status === 404) {
            setPdfs([]);
            return;
          }
          throw new Error("Failed to fetch PDFs");
        }

        const data = await response.json();
        setPdfs(data.pdfs || []);
      } catch (err) {
        console.error("Error fetching PDFs:", err);
        setError(err instanceof Error ? err.message : "Failed to load PDFs");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPdfs();
  }, [routePathPrefix]);

  return { pdfs, isLoading, error };
}

/**
 * Fetch all PDFs under a route prefix in a SINGLE request and group them
 * by their exact routePath. Replaces N individual `usePdfs()` calls with one
 * network round-trip.
 *
 * Usage:
 *   const pdfs = usePdfsByPrefixGrouped("/waste-management/solid-waste");
 *   const rules = pdfs["/waste-management/solid-waste/rules-notification"] ?? [];
 */
export function usePdfsByPrefixGrouped(routePathPrefix: string) {
  const [grouped, setGrouped] = useState<Record<string, PdfItem[]>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPdfs = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(
          `${CMS_BACKEND_URL}/pdfs?routePathPrefix=${encodeURIComponent(routePathPrefix)}&limit=500`
        );

        if (!response.ok) {
          if (response.status === 404) {
            setGrouped({});
            return;
          }
          throw new Error("Failed to fetch PDFs");
        }

        const data = await response.json();
        const all: PdfItem[] = data.pdfs || [];

        // Group by routePath
        const map: Record<string, PdfItem[]> = {};
        for (const pdf of all) {
          const key = pdf.routePath;
          if (!map[key]) map[key] = [];
          map[key].push(pdf);
        }
        setGrouped(map);
      } catch (err) {
        console.error("Error fetching PDFs:", err);
        setError(err instanceof Error ? err.message : "Failed to load PDFs");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPdfs();
  }, [routePathPrefix]);

  return { grouped, isLoading, error };
}

export type { PdfItem };
