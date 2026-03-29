import DocumentCard from "../../components/DocumentCard";

const standingorders = "/assets/standingorders.svg";

const documents = [
  { id: 1, title: "Circular-Amendment (MPCB_AST_TB-3651 dated 11_09_2017)", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Management/Inspection%20Procedure/Procedure/Circular-Amendment%20(MPCB_AST_TB-3651%20dated%2011_09_2017).pdf" },
  { id: 2, title: "Four online applications - C2E, C2O, C2R and Hazardous Waste Authorization(Form-1) for new Registered units will be available on 'MAITRI' portal", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Management/Inspection%20Procedure/Procedure/Four%20online%20applications%20-%20C2E,%20C2O,%20C2R%20and%20Hazardous%20Waste%20Authorization(Form-1)%20for%20new%20Registered%20units%20will%20be%20available%20on%20'MAITRI'%20portal.pdf" },
  { id: 3, title: "Introduction of _Randomized Risk Based Inspection and Sampling_ Procedure through software bases tool", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Management/Inspection%20Procedure/Procedure/Introduction%20of%20_Randomized%20Risk%20Based%20Inspection%20and%20Sampling_%20Procedure%20through%20software%20bases%20tool.pdf" },
  { id: 4, title: "Laboratory analysis and sampling charges", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Management/Inspection%20Procedure/Procedure/Laboratory%20analysis%20and%20sampling%20charges.pdf" },
  { id: 5, title: "Uploading visit report on Board's website within 24 hours", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Management/Inspection%20Procedure/Procedure/Uploading%20visit%20report%20on%20Board's%20website%20within%2024%20hours.pdf" },
  { id: 6, title: "circular _Center Inspection system (CIS)_Randomized Risk Based inspection and Sampling", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Management/Inspection%20Procedure/Procedure/circular%20_Center%20Inspection%20system%20(CIS)_Randomized%20Risk%20Based%20inspection%20and%20Sampling.pdf" },
  { id: 7, title: "Implementation of Web-portal - _ec-MPCB_", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Management/Inspection%20Procedure/Procedure/Implementation%20of%20Web-portal%20-%20_ec-MPCB_.pdf" },
];

function InspectionProcedure() {
  return (
    <div className="font-family-helvetica">
      {/* Banner */}
      <section className="w-full flex justify-center bg-white">
        <div className="w-full max-w-[1282px] px-0 md:px-4">
          <div className="relative w-full h-[200px] md:h-[280px] md:rounded-t-[48px] overflow-hidden">
            <div
              className="absolute inset-0 z-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${standingorders})` }}
            />
            <div
              className="absolute inset-0 z-10 bg-cover bg-center blur-sm scale-105"
              style={{
                backgroundImage: `url(${standingorders})`,
                WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 70%)",
                maskImage: "linear-gradient(to bottom, black 0%, transparent 70%)",
              }}
            />
            <div className="absolute inset-0 z-20 bg-linear-to-b from-[#00A3FF]/30 via-[#00A3FF]/60 to-white" />
            <div className="relative z-30 flex flex-col items-center justify-center h-full text-center px-6 mt-[-20px] md:mt-[-30px]">
              <h1 className="text-[24px] md:text-[40px] font-bold text-[#000000] tracking-tight leading-tight mb-4 md:mb-8">
                Inspection Procedure
              </h1>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-10 bg-linear-to-t from-white to-transparent z-40" />
          </div>
        </div>
      </section>

      {/* Document Cards */}
      <section className="w-full flex justify-center bg-white py-8 md:py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc) => (
              <DocumentCard key={doc.id} document={doc} wide={false} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default InspectionProcedure;
