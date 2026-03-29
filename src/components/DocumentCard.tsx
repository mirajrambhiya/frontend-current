import { Eye, Download, FileText } from "lucide-react";

interface DocumentCardProps {
  document: {
    id: number | string;
    title: string;
    department?: string;
    date?: string;
    pdfUrl?: string;
    description?: string;
    fileSize?: string;
  };
  /** @deprecated No longer used — cards are now fully responsive */
  wide?: boolean;
}

function DocumentCard({ document }: DocumentCardProps) {
  const handleDownload = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!document.pdfUrl) return;

    try {
      const response = await fetch(document.pdfUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = window.document.createElement("a");
      a.href = url;
      a.download = document.title.endsWith(".pdf")
        ? document.title
        : `${document.title}.pdf`;
      window.document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      window.document.body.removeChild(a);
    } catch (error) {
      console.error("Download failed:", error);
      // Fallback: open in new tab
      window.open(document.pdfUrl, "_blank");
    }
  };

  const handleView = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!document.pdfUrl) return;
    // Use Google Docs viewer to display PDF inline in browser
    const viewerUrl = `https://docs.google.com/viewer?url=${encodeURIComponent(document.pdfUrl)}&embedded=true`;
    window.open(viewerUrl, "_blank", "noopener,noreferrer");
  };
  const hasValidPdfUrl = document.pdfUrl && document.pdfUrl !== "#";

  return (
    <div className="w-full bg-white border border-gray-200 rounded-[16px] p-4 flex flex-col shadow-[0_2px_8px_rgba(0,0,0,0.04)] h-full">
      {/* Header with icon and title */}
      <div className="flex gap-3 min-w-0">
        <div className="w-9 h-9 bg-[#0085E2]/10 rounded-[12px] flex items-center justify-center shrink-0">
          <FileText className="w-4 h-4 text-[#0085E2]" />
        </div>
        <h4
          className="text-[13px] font-semibold text-gray-800 leading-snug min-w-0 line-clamp-2"
          title={document.title}
        >
          {document.title}
        </h4>
      </div>

      {/* Meta info - only show if department or date exists */}
      {(document.department || document.date) && (
        <div className="flex items-center gap-2 text-[11px] text-gray-500 mt-2">
          {document.department && (
            <span className="font-medium">{document.department}</span>
          )}
          {document.date && (
            <span className="flex items-center gap-1">
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <rect
                  x="3"
                  y="4"
                  width="18"
                  height="18"
                  rx="2"
                  ry="2"
                  strokeWidth="2"
                />
                <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" />
                <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" />
                <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" />
              </svg>
              {document.date}
            </span>
          )}
        </div>
      )}

      {/* Description */}
      {document.description && (
        <p className="text-[11px] text-gray-500 mt-1.5 line-clamp-2">
          {document.description}
        </p>
      )}

      {/* File size */}
      {document.fileSize && (
        <p className="text-[11px] text-gray-400 mt-1">
          Size: {document.fileSize}
        </p>
      )}

      {/* Spacer to push buttons to bottom */}
      <div className="flex-grow" />

      {/* Action buttons - always at bottom */}
      <div className="flex gap-2 mt-3">
        {hasValidPdfUrl ? (
          <>
            <button
              onClick={handleView}
              className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] text-gray-600 border border-gray-200 rounded-full hover:border-[#0085E2] hover:text-[#0085E2] transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              View
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] text-white bg-[#0085E2] rounded-full hover:bg-[#0070C0] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </button>
          </>
        ) : (
          <>
            <button
              disabled
              className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] text-gray-400 border border-gray-200 rounded-full cursor-not-allowed opacity-50"
            >
              <Eye className="w-3.5 h-3.5" />
              View
            </button>
            <button
              disabled
              className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] text-white bg-gray-400 rounded-full cursor-not-allowed opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default DocumentCard;
