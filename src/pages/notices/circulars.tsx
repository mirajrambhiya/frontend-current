import { usePdfs } from "../../components/PdfDisplay";
import DocumentCard from "../../components/DocumentCard";

const standingorders = "/assets/standingorders.svg";

function NoticeCirculars() {
  const { pdfs, isLoading, error } = usePdfs("/notices/publichearings/circulars");

  return (
    <div className="font-family-helvetica">
      {/* Top Banner Section */}
      <section className="w-full flex justify-center bg-white">
        <div className="w-full max-w-[1282px] px-4">
          <div className="relative w-full h-[200px] md:h-[250px] lg:h-[280px] rounded-t-[30px] md:rounded-t-[40px] lg:rounded-t-[48px] overflow-hidden">
            <div
              className="absolute inset-0 z-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${standingorders})` }}
            />
            <div
              className="absolute inset-0 z-10 bg-cover bg-center blur-sm scale-105"
              style={{
                backgroundImage: `url(${standingorders})`,
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 0%, transparent 70%)",
                maskImage:
                  "linear-gradient(to bottom, black 0%, transparent 70%)",
              }}
            />
            <div className="absolute inset-0 z-20 bg-linear-to-b from-[#00A3FF]/30 via-[#00A3FF]/60 to-white" />
            <div className="relative z-30 flex flex-col items-center justify-center h-full text-center px-4 md:px-6 mt-[-20px] md:mt-[-30px]">
              <h1 className="text-[28px] md:text-[36px] lg:text-[40px] font-bold text-[#000000] tracking-tight leading-tight md:leading-none mb-4 md:mb-8">
                Public Hearings Circulars
              </h1>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-10 bg-linear-to-t from-white to-transparent z-40" />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          {isLoading && (
            <p className="text-center text-gray-500 text-[14px]">Loading...</p>
          )}
          {error && (
            <p className="text-center text-red-500 text-[14px]">{error}</p>
          )}
          {!isLoading && !error && pdfs.length === 0 && (
            <p className="text-center text-gray-500 text-[14px]">No documents found.</p>
          )}
          {!isLoading && !error && pdfs.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {pdfs.map((doc) => (
                <DocumentCard
                  key={doc.id}
                  document={{
                    id: doc.id,
                    title: doc.name || doc.originalName,
                    pdfUrl: doc.azureUrl,
                  }}
                  wide={true}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default NoticeCirculars;
