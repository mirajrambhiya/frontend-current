import PageBanner from '@/components/PageBanner';
import Sidebar from '@/components/Sidebar';
import { usePdfs, type PdfItem } from '@/components/PdfDisplay';

// Table data - grouped by S.No
const industriesData = [
  {
    sNo: "1.",
    items: [
      {
        label: "List A 1)",
        text: "List of the units to whom Central Ground Water Authority (CGWA), Delhi granted NOC for ground water use.",
        pdfUrl: "#"
      },
      {
        label: "List A 2)",
        text: "LIST OF INDUSTRIES / INFRASTRUCTURE PROJECTS / MINING PROJECTS HAVING VALID NOC OF CGWA, NEW DELHI AS ON 31.7.2016.",
        pdfUrl: "#"
      }
    ]
  },
  {
    sNo: "2.",
    items: [
      {
        label: "List B",
        text: "List of industries requiring NOC from CGWA and are in process.",
        pdfUrl: "#"
      }
    ]
  }
];

// Strip punctuation for loose matching (e.g. "List A 1)" matches "List A 1")
const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();

// Helper: find a CMS PDF matching a label
const findMatchingPdf = (pdfs: PdfItem[], label: string): PdfItem | undefined => {
  const normLabel = normalize(label);
  return pdfs.find((p) => {
    const normName = normalize(p.name || p.originalName || '');
    return normName.includes(normLabel) || normLabel.includes(normName);
  });
};

function ListOfIndustries() {
  const { pdfs: cmsPdfs } = usePdfs('/environmental-quality/water-quality/list-of-industries');
  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      <PageBanner title="Environmental Quality" />

      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            <Sidebar activeItem="Water Quality" />

            <div className="flex-1">
              <div className="rounded-[20px] md:rounded-[24px] p-5 md:p-8 min-h-[400px] border border-gray-100 shadow-sm bg-white relative">
                <h2 className="text-[20px] md:text-[24px] font-bold text-gray-900 mb-8 uppercase border-b border-gray-200 pb-4">
                  LIST OF INDUSTRIES TO WHOM CENTRAL GROUND WATER BOARD (CGWB) NOC IS REQUIRED
                </h2>

                <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  {/* Table */}
                  <div className="border border-gray-200 rounded-[35px] overflow-hidden">
                    <table className="w-full border-collapse">
                      <tbody className="divide-y divide-gray-100">
                        {industriesData.map((group, groupIdx) => (
                          group.items.map((item, itemIdx) => (
                            <tr key={`${groupIdx}-${itemIdx}`} className="hover:bg-gray-50/50 transition-colors">
                              {itemIdx === 0 && (
                                <td
                                  rowSpan={group.items.length}
                                  className="py-6 px-8 text-[14px] text-gray-500 align-top w-16 border-r border-gray-100"
                                >
                                  {group.sNo}
                                </td>
                              )}
                              <td className="py-6 px-4 text-[14px] text-gray-700">
                                <div>
                                  <span className="text-[#0085E2] font-semibold">{item.label}</span>
                                  {" : "}
                                  <span>{item.text}</span>
                                </div>
                              </td>
                              <td className="py-6 px-6 align-top w-20">
                                <div
                                  onClick={() => {
                                    const matchedPdf = findMatchingPdf(cmsPdfs, item.label);
                                    const url = matchedPdf ? matchedPdf.azureUrl : item.pdfUrl;
                                    if (url !== '#') window.open(url, '_blank');
                                  }}
                                  className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center cursor-pointer hover:bg-[#0085E2] transition-colors group"
                                >
                                  <svg className="w-5 h-5 text-[#0085E2] group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                  </svg>
                                </div>
                              </td>
                            </tr>
                          ))
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ListOfIndustries;
