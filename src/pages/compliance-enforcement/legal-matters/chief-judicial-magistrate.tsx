import PageBanner from "../../../components/PageBanner";

interface ChiefJudicialMagistrateData {
  caseNo: string;
  orderDate: string;
  particulars: string;
  link?: string;
}

const chiefJudicialMagistrateData: ChiefJudicialMagistrateData[] = [
  {
    caseNo: "241/2015",
    orderDate: "23/05/2018",
    particulars: "M/s.Ellora Buildwell pvt Ltd",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20Trial%20Courts%20Under%20Various%20Environmental%20law's%20Before%20the/Chief%20Judicial%20Magistrate/M_s.Ellora%20Buildwell%20pvt%20Ltd.pdf",
  },
  {
    caseNo: "927/2015",
    orderDate: "22/05/2018",
    particulars: 'M/s.Sara Builders and Developers "Sara city"',
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20Trial%20Courts%20Under%20Various%20Environmental%20law's%20Before%20the/Chief%20Judicial%20Magistrate/M_s.Sara%20Builders%20and%20Developers%20_Sara%20city_.pdf",
  },
  {
    caseNo: "1184/2015",
    orderDate: "22/05/2018",
    particulars: "M/s.Adi Realties",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20Trial%20Courts%20Under%20Various%20Environmental%20law's%20Before%20the/Chief%20Judicial%20Magistrate/M_s.Adi%20Realties.pdf",
  },
  {
    caseNo: "3811/2014",
    orderDate: "15/03/2018",
    particulars: "M/s.Sanskruti and Essen Associates",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20Trial%20Courts%20Under%20Various%20Environmental%20law's%20Before%20the/Chief%20Judicial%20Magistrate/M_s.Sanskruti%20and%20Essen%20Associates.pdf",
  },
  {
    caseNo: "422/2016",
    orderDate: "13/12/2017",
    particulars: "M/s.Gokuldham CHS Ltd",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20Trial%20Courts%20Under%20Various%20Environmental%20law's%20Before%20the/Chief%20Judicial%20Magistrate/M_s.Gokuldham%20CHS%20Ltd.pdf",
  },
  {
    caseNo: "1411/2017",
    orderDate: "16/11/2017",
    particulars: "M/s.Abhinav Rainbow developers and promotors",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20Trial%20Courts%20Under%20Various%20Environmental%20law's%20Before%20the/Chief%20Judicial%20Magistrate/M_s.Abhinav%20Rainbow%20developers%20and%20promotors.pdf",
  },
  {
    caseNo: "245/2012",
    orderDate: "28/06/2016",
    particulars: "Neptune developers",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20Trial%20Courts%20Under%20Various%20Environmental%20law's%20Before%20the/Chief%20Judicial%20Magistrate/Neptune%20developers.pdf",
  },
  {
    caseNo: "33/2013",
    orderDate: "05/06/2014",
    particulars: "M/s.High Tech. Carbon, Khalapur, Dist: Raigad",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20Trial%20Courts%20Under%20Various%20Environmental%20law's%20Before%20the/Chief%20Judicial%20Magistrate/M_s.High%20Tech.%20Carbon,%20Khalapur,%20Dist_%20Raigad.pdf",
  },
  {
    caseNo: "371/2001",
    orderDate: "29/07/2013",
    particulars: "M/s. Omega Packaging and others.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20Trial%20Courts%20Under%20Various%20Environmental%20law's%20Before%20the/Chief%20Judicial%20Magistrate/M_s.%20Omega%20Packaging%20and%20others.pdf",
  },
  {
    caseNo: "381/2009",
    orderDate: "03/03/2010",
    particulars: "Virar Municipal Council.V/s M.P.C.Board.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Archive/Orders%20Passed%20By%20Trial%20Courts%20Under%20Various%20Environmental%20law's%20Before%20the/Chief%20Judicial%20Magistrate/Virar%20Municipal%20Council.V_s%20M.P.C.Board.pdf",
  },
];

const ChiefJudicialMagistrate = () => {
  return (
    <div className="min-h-screen bg-white">
      <PageBanner
        title="CHIEF JUDICIAL MAGISTRATE"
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
                    Date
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
              {chiefJudicialMagistrateData.map((row, idx) => (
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

export default ChiefJudicialMagistrate;
