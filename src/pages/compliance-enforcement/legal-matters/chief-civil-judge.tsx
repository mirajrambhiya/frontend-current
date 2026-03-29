import PageBanner from "../../../components/PageBanner";

interface CivilJudgeData {
  caseNo: string;
  orderDate: string;
  particulars: string;
  link?: string;
}

const civilJudgeData: CivilJudgeData[] = [
  {
    caseNo: "81/2014",
    orderDate: "05/04/2017",
    particulars: "MPCB VS Padmashri builder",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20Trial%20Courts%20Under%20Various%20Environmental%20law's%20Before%20the/Civil%20Judge/MPCB%20VS%20Padmashri%20builder.pdf",
  },
  {
    caseNo: "430/2015",
    orderDate: "06/09/2016",
    particulars: "MPCB VS Bhaveshvar PVT Ltd",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20Trial%20Courts%20Under%20Various%20Environmental%20law's%20Before%20the/Civil%20Judge/MPCB%20VS%20Bhaveshvar%20PVT%20Ltd.pdf",
  },
  {
    caseNo: "12/2016",
    orderDate: "11/01/2016",
    particulars: "MPCB VS Hotel Tip Top international Pvt Ltd",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20Trial%20Courts%20Under%20Various%20Environmental%20law's%20Before%20the/Civil%20Judge/MPCB%20VS%20Hotel%20Tip%20Top%20international%20Pvt%20Ltd.pdf",
  },
  {
    caseNo: "Writ Petition No.2624/2001",
    orderDate: "24/01/2011",
    particulars:
      "The Grahak Panchayat, Hingaghat through its President V/s. The State of Maharashtra through the Collector, Wardha and Others",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20Trial%20Courts%20Under%20Various%20Environmental%20law's%20Before%20the/Civil%20Judge/THEGRA~1.PDF",
  },
  {
    caseNo: "355/2009",
    orderDate: "30/10/2010",
    particulars:
      "Smt. Kashibai Appaso Kosti V/s Maharashtra State Electricity Co.Ltd.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20Trial%20Courts%20Under%20Various%20Environmental%20law's%20Before%20the/Civil%20Judge/Smt.%20Kashibai%20Appaso%20Kosti%20V_s%20Maharashtra%20State%20Electricity%20Co.Ltd.pdf",
  },
];

const CivilJudge = () => {
  return (
    <div className="min-h-screen bg-white">
      <PageBanner
        title="ORDER PASSED BY TRIAL COURTS UNDER VARIOUS ENVIRONMENT LAW'S BEFORE THE :-CIVIL JUDGE/JR.DIVISION/SR.DIVISION"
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
                    Particulars
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {civilJudgeData.map((row, idx) => (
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

export default CivilJudge;
