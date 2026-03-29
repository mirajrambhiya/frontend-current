import PageBanner from "../../../components/PageBanner";

interface AurangabadBenchWaterData {
  caseNo: string;
  orderDate: string;
  particulars: string;
  link?: string;
}

const aurangabadBenchWaterData: AurangabadBenchWaterData[] = [
  {
    caseNo: "W.P.No.5644/2005",
    orderDate: "13/03/2008",
    particulars:
      "Andhashraddha Nirmulan Samity, Maharashtra V/s. State of Maharashtra and Others.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20The%20High%20Court/Auranagabad%20Bench/Water%20(P%20&%20CP)%20Act,%201974/Andhashraddha%20Nirmulan%20Samity,%20Maharashtra%20V_s.%20State%20of%20Maharashtra%20and%20Others.pdf",
  },
];

const AurangabadBenchWaterArchive = () => {
  return (
    <div className="min-h-screen bg-white">
      <PageBanner
        title="AURANGABAD BENCH - WATER (P & CP) ACT, 1974"
        subTitle="ARCHIVE"
        image="/assets/standingorders.svg"
      />

      <div className="max-w-[1280px] mx-auto px-4 py-12">
        <div className="border border-gray-200 rounded-[35px] overflow-hidden w-full shadow-sm">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="py-6 px-6 text-left w-[20%]">
                  <div className="text-[14px] font-bold text-gray-800">
                    Case No.
                  </div>
                </th>
                <th className="py-6 px-6 text-left w-[20%]">
                  <div className="text-[14px] font-bold text-gray-800">
                    Order Date
                  </div>
                </th>
                <th className="py-6 px-6 text-left w-[60%]">
                  <div className="text-[14px] font-bold text-gray-800">
                    particulars
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {aurangabadBenchWaterData.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-5 px-6 text-[14px] text-gray-600 font-medium align-top">
                    {row.caseNo}
                  </td>
                  <td className="py-5 px-6 text-[14px] text-gray-600 font-medium align-top">
                    {row.orderDate}
                  </td>
                  <td className="py-5 px-6 text-[14px] leading-relaxed align-top">
                    {row.link ? (
                      <a
                        href={row.link}
                        className="hover:underline cursor-pointer text-[#0085E2] font-medium"
                      >
                        {row.particulars}
                      </a>
                    ) : (
                      <span className="text-gray-700">{row.particulars}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AurangabadBenchWaterArchive;
