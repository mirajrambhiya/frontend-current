import PageBanner from "../../../components/PageBanner";

interface NagpurBenchEnvironmentRulesData {
  caseNo: string;
  orderDate: string;
  particulars: string;
  link?: string;
}

const nagpurBenchEnvironmentRulesData: NagpurBenchEnvironmentRulesData[] = [
  {
    caseNo: "PIL No.52/2012",
    orderDate: "27/02/2013",
    particulars: "M/s.Shobhatai Padanvis Vs Govt. of India & Others",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20The%20High%20Court/Nagpur%20Bench/Environment%20(P)%20Act,%201986%20and%20Rules%20made%20there%20under/Environment%20(P)%20Rules,%201986_/M_s.Shobhatai%20Padanvis%20Vs%20Govt.%20of%20India%20&%20Others.pdf",
  },
  {
    caseNo: "W.P.No.1221/2009",
    orderDate: "19/11/2009",
    particulars:
      "Shri Nilesh Pandurang Kharbade V/s. The State of Maharashtra and Others",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20The%20High%20Court/Nagpur%20Bench/Environment%20(P)%20Act,%201986%20and%20Rules%20made%20there%20under/Environment%20(P)%20Rules,%201986_/SHRINI~1.PDF",
  },
];

const NagpurBenchEnvironmentRules = () => {
  return (
    <div className="min-h-screen bg-white">
      <PageBanner
        title="NAGPUR BENCH- ENVIRONMENT (P) RULES, 1986"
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
              {nagpurBenchEnvironmentRulesData.map((row, idx) => (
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

export default NagpurBenchEnvironmentRules;
