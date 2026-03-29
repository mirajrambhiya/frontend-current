import { ambujaData, ultraTechData, manikgarhData, accData } from "../utils/petcoke";

const standingorders = "/assets/standingorders.svg";

const ReportTable = ({
  data,
  companyName,
}: {
  data: { quarter: string; complianceReportUrl?: string; consentCopyUrl?: string }[];
  companyName: string;
}) => (
  <div className="mb-12">
    <h3 className="text-[16px] font-semibold text-gray-800 mb-4 pl-2 border-l-4 border-[#0085E2]">
      {companyName}
    </h3>
    <div className="border border-gray-300 rounded-lg overflow-x-auto shadow-sm">
      <table className="w-full border-collapse min-w-[600px]">
        <thead>
          <tr className="bg-[#EAEAEA] text-[#333333]">
            <th className="py-3 px-4 text-left font-bold border-r border-gray-300 w-1/3">
              Quarter
            </th>
            <th className="py-3 px-4 text-left font-bold border-r border-gray-300 w-1/3">
              Compliance Report
            </th>
            <th className="py-3 px-4 text-left font-bold w-1/3">
              Consent Copy
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-300">
          {data.map((row, idx) => (
            <tr
              key={idx}
              className="bg-white hover:bg-gray-50 transition-colors"
            >
              <td className="py-3 px-4 text-[14px] text-gray-700 border-r border-gray-300 font-medium">
                {row.quarter}
              </td>
              <td
                className={`py-3 px-4 text-[14px] border-r border-gray-300 ${row.complianceReportUrl ? "text-[#0085E2] hover:underline cursor-pointer" : "text-gray-400"}`}
                onClick={() => row.complianceReportUrl && window.open(row.complianceReportUrl, "_blank", "noopener,noreferrer")}
              >
                {row.complianceReportUrl ? "Click Here" : "N/A"}
              </td>
              <td
                className={`py-3 px-4 text-[14px] ${row.consentCopyUrl ? "text-[#0085E2] hover:underline cursor-pointer" : "text-gray-400"}`}
                onClick={() => row.consentCopyUrl && window.open(row.consentCopyUrl, "_blank", "noopener,noreferrer")}
              >
                {row.consentCopyUrl ? "Click Here" : "N/A"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

function ComplianceReport() {
  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      {/* Top Banner Section - RTI Style */}
      <section className="w-full flex justify-center bg-white">
        <div className="w-full max-w-[1282px] px-4">
          <div className="relative w-full h-[200px] md:h-[280px] rounded-t-[30px] md:rounded-t-[48px] overflow-hidden">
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
              <h1 className="text-[24px] md:text-[40px] font-bold text-[#000000] tracking-tight leading-tight md:leading-none mb-4">
                Compliance Report Of Industries Using Petcoke
              </h1>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-10 bg-linear-to-t from-white to-transparent z-40" />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          {/* Legal Header */}
          <div className="mb-10 text-center mx-auto max-w-5xl">
            <h2 className="text-[14px] md:text-[18px] font-bold text-gray-800 leading-relaxed uppercase border-b-2 border-gray-200 pb-4">
              FORTNIGHTLY REPORT OF AUTHORIZED INDUSTRIES FOR USE OF PET COKE IN
              REFERENCE TO WRIT PETITION(CIVIL) 13025/1985 TITLED "M.C. MEHTA
              VERSUS UNION OF INDIA & ORS. PENDING IN HON'BLE SUPREME COURT OF
              INDIA
            </h2>
          </div>

          {/* Tables */}
          <div className="max-w-5xl mx-auto">
            <ReportTable
              companyName="M/s. Ambuja Cements Limited, Unit - Maratha Cement Works"
              data={ambujaData}
            />

            <ReportTable
              companyName="M/s UltraTech Cement Ltd (Unit: Awarpur Cement Works)"
              data={ultraTechData}
            />

            <ReportTable
              companyName="Manikgarh Cement & Manikgarh Cement Unit -II (including 60 MW Captive Power Plant)"
              data={manikgarhData}
            />

            <ReportTable
              companyName="ACC Ltd Chanda Cement Works"
              data={accData}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default ComplianceReport;
