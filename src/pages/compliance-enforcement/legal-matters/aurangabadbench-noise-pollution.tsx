import PageBanner from "../../../components/PageBanner";

interface AurangabadNoisePollutionData {
  caseNo: string;
  orderDate: string;
  particulars: string;
  link?: string;
}

const aurangabadNoisePollutionData: AurangabadNoisePollutionData[] = [
  {
    caseNo: "W.P.no.4882/2013",
    orderDate: "19/12/2013",
    particulars: "Dr Nandkumar Ukadgaonkar V/s State of Maharashtra and Others",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20The%20High%20Court/Auranagabad%20Bench/Environment%20(P)%20Act,%201986%20and%20Rules%20made%20there%20under/The%20Noise%20Pollution%20(Regulation%20and%20Control)%20Rules,%202000/DRNAND~1.PDF",
  },
  {
    caseNo: "PIL No 173/2010",
    orderDate: "16/08/2016",
    particulars: "Mahesh Bedekar V/s. State of Maharashtra",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20The%20High%20Court/Auranagabad%20Bench/Environment%20(P)%20Act,%201986%20and%20Rules%20made%20there%20under/The%20Noise%20Pollution%20(Regulation%20and%20Control)%20Rules,%202000/MAHESH~1.PDF",
  },
  {
    caseNo: "PIL W.P.nos.2053/2003 & 74/2007",
    orderDate: "26/02/2009",
    particulars: "Awaaz foundation & The State of Maharashtra & Others",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20The%20High%20Court/Auranagabad%20Bench/Environment%20(P)%20Act,%201986%20and%20Rules%20made%20there%20under/The%20Noise%20Pollution%20(Regulation%20and%20Control)%20Rules,%202000/AWAAZF~1.PDF",
  },
  {
    caseNo: "PIL No.32/2006",
    orderDate: "22/03/2007",
    particulars: "Mr. Gaurang R. Vora V/s State of Maharashtra and Others",
    link: "#",
  },
];

const AurangabadBenchNoisePollution = () => {
  return (
    <div className="min-h-screen bg-white">
      <PageBanner
        title="THE NOISE POLLUTION (REGULATION AND CONTROL) RULES, 2000"
        image="/assets/standingorders.svg"
      />

      <div className="max-w-[1280px] mx-auto px-4 py-12">
        <div className="border border-gray-200 rounded-[35px] overflow-hidden w-full shadow-sm">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="py-6 px-6 text-left w-[25%]">
                  <div className="text-[14px] font-bold text-gray-800">
                    Case No.
                  </div>
                </th>
                <th className="py-6 px-6 text-left w-[20%]">
                  <div className="text-[14px] font-bold text-gray-800">
                    Order Date
                  </div>
                </th>
                <th className="py-6 px-6 text-left w-[55%]">
                  <div className="text-[14px] font-bold text-gray-800">
                    particulars
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {aurangabadNoisePollutionData.map((row, idx) => (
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

export default AurangabadBenchNoisePollution;
