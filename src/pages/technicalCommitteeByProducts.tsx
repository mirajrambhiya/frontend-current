import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import DocumentCard from "../components/DocumentCard";

const bannerImage = "/assets/standingorders.svg";

const sidebarTabs = ["Important Circular", "Agenda and Minutes"];

const PaginatedSection = ({ documents }: { documents: any[] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 4;
  const totalPages = Math.ceil(documents.length / ITEMS_PER_PAGE);
  const currentDocuments = documents.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const getPageNumbers = (curr: number, total: number) => {
    const pages: any[] = [];
    if (total <= 3) {
      for (let i = 1; i <= total; i++) pages.push(i);
    } else {
      if (curr <= 2) pages.push(1, 2, 3, "...", total);
      else if (curr >= total - 1)
        pages.push(1, "...", total - 2, total - 1, total);
      else pages.push(1, "...", curr - 1, curr, curr + 1, "...", total);
    }
    return pages;
  };

  return (
    <div className="mt-0">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {currentDocuments.map((doc) => (
          <DocumentCard key={doc.id} document={doc} wide={false} />
        ))}
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          <button
            onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
            disabled={currentPage === 1}
            className={`w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 transition-colors cursor-pointer ${currentPage === 1 ? "text-gray-300 cursor-not-allowed" : "text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2]"}`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {getPageNumbers(currentPage, totalPages).map((page, index) =>
            page === "..." ? (
              <span key={`e-${index}`} className="px-2 text-gray-400 text-sm">...</span>
            ) : (
              <button
                key={page}
                onClick={() => setCurrentPage(page as number)}
                className={`w-8 h-8 flex items-center justify-center rounded-full text-[13px] font-medium transition-all duration-300 cursor-pointer
                  ${currentPage === page ? "bg-[#0085E2] text-white shadow-md shadow-blue-200 scale-110" : "text-gray-600 hover:bg-gray-50"}`}
              >
                {page}
              </button>
            )
          )}
          <button
            onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
            disabled={currentPage === totalPages}
            className={`w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 transition-colors cursor-pointer ${currentPage === totalPages ? "text-gray-300 cursor-not-allowed" : "text-gray-600 hover:border-[#0085E2] hover:text-[#0085E2]"}`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

const BASE = "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Technical-Committee-Pollution-Load/Agenda-and-Minutes";

const agendaData = [
  { srNo: "1",  date: "24/04/2025", agenda: [{ text: "1st Technical Committee meeting (2025-26)", url: `${BASE}/24-04-2025/Agenda/Index_1st_Meeting_2025-26.pdf` }], minutes: [{ text: "1st Technical Committee meeting (2025-26)", url: `${BASE}/24-04-2025/Minutes/Minutes_of_1st_Meeting-2025-26.pdf` }] },
  { srNo: "2",  date: "18/02/2025", agenda: [{ text: "6th Technical Committee meeting (2024-25)", url: `${BASE}/18-02-2025/Agenda/Index_6th_meeting_2024-25.pdf` }], minutes: [{ text: "6th Technical Committee meeting (2024-25)", url: `${BASE}/18-02-2025/Minutes/Minutes_of_6th_Meeting_2024-25_123-output.pdf` }] },
  { srNo: "3",  date: "30/12/2024", agenda: [{ text: "5th Technical Committee meeting (2024-25)", url: `${BASE}/30-12-2024/Agenda/Index_5th_meeting_2024-25.pdf` }], minutes: [{ text: "5th Technical Committee meeting (2024-25)", url: `${BASE}/30-12-2024/Minutes/Minutes_of_5th_meeting.pdf` }] },
  { srNo: "4",  date: "25/10/2024", agenda: [{ text: "4rthTechnical Committee meeting (2024-25)", url: `${BASE}/25-10-2024/Agenda/Agenda_4th_Technical_Committee_meeting.pdf` }], minutes: [{ text: "4rth Technical Committee meeting (2024-25)", url: `${BASE}/25-10-2024/Minutes/4th_Technical_Committee_Meeting_123.pdf` }] },
  { srNo: "5",  date: "16/08/2024", agenda: [{ text: "3rd Technical Committee meeting (2024-25)", url: `${BASE}/16-08-2024/Agenda/Agenda_3_Meeting_PDF.pdf` }], minutes: [{ text: "3rd Technical Committee meeting (2024-25)", url: `${BASE}/16-08-2024/Minutes/MOM_of_3rd_Techanical_Committee_Meeting.pdf` }] },
  { srNo: "6",  date: "19/06/2024", agenda: [{ text: "2nd meeting of Technical Committee (2024-25)", url: `${BASE}/19-06-2024/Agenda/Agenda_of_2nd_Meeting_24-25.pdf` }], minutes: [{ text: "2nd meeting of Technical Committee (2024-25)", url: `${BASE}/19-06-2024/Minutes/Minutes_of_2nd_Meeting_24-25.pdf` }] },
  { srNo: "7",  date: "03/05/2024", agenda: [{ text: "1st meeting of Technical Committee (2024-25)", url: `${BASE}/03-05-2024/Agenda/1st_Meeting_of_Technical_Committee_.pdf` }], minutes: [{ text: "1st meeting of Technical Committee (2024-25)", url: `${BASE}/03-05-2024/Minutes/Minutes_of_1st_Meeting_2024-25.pdf` }] },
  { srNo: "8",  date: "06/03/2024", agenda: [{ text: "6th Technical Committee Meeting 2023-2024", url: `${BASE}/06-03-2024/Agenda/Index_for_6th_MEETING__2023-24__OF_TECHNICAL_COMMITTEE_FOR_CERTIFICATION_OF_NO_INCREASE_IN_POLLUTION` }], minutes: [{ text: "6th Technical Committee Meeting 2023-2024", url: `${BASE}/06-03-2024/Minutes/Minutes_of_6th_meeting_of_Technical_Committee__2023-2024_.pdf` }] },
  { srNo: "9",  date: "31/01/2024", agenda: [{ text: "5th Technical Committee Meeting 2023-2024", url: `${BASE}/31-01-2024/Agenda/5th_Agenda_of_Technical_committee.pdf` }], minutes: [{ text: "5th Technical Committee Meeting 2023-2024", url: `${BASE}/31-01-2024/Minutes/5th_Meeting_of_Technical_committee.pdf` }] },
  { srNo: "10", date: "28/11/2023", agenda: [{ text: "4th Technical Committee Meeting 2023-2024", url: `${BASE}/28-11-2023/Agenda/Agenda_4th_Technical_Committee_Meeting_held_on_28_11_2023.pdf` }], minutes: [{ text: "4th Technical Committee Meeting 2023-2024", url: `${BASE}/28-11-2023/Minutes/Minutes_of_4th_meeting_of_Technical_Committee_-_2023_-_2024.pdf` }] },
  { srNo: "11", date: "06/09/2023", agenda: [{ text: "3rd Technical Committee Meeting 2023-2024", url: `${BASE}/06-09-2023/Agenda/Agenda_of_3rd_Technical_Committee_Meeting_2023-24.pdf` }], minutes: [{ text: "3rd Technical Committee Meeting 2023-2024", url: `${BASE}/06-09-2023/Minutes/Minutes_of_3rd_meeting_of_Technical_Committee706.pdf` }] },
  { srNo: "12", date: "09/06/2023", agenda: [{ text: "2nd Technical Committee meeting 2023-2024", url: `${BASE}/09-06-2023/Agenda/Index_of_Agenda_NIPL_meeting_9_June_2023.pdf` }], minutes: [{ text: "2nd Technical Committee meeting 2023-2024", url: `${BASE}/09-06-2023/Minutes/2nd_Meeting_NIPL_dated_9th_June_2023__1__compressed.pdf` }] },
  { srNo: "13", date: "09/06/2023", agenda: [{ text: "1st Technical Committee meeting 2023-2024 (2nd Sitting)", url: `${BASE}/09-06-2023/Agenda/Index_of_Agenda_NIPL_meeting_9_June_2023.pdf` }], minutes: [{ text: "1st Technical Committee meeting 2023-2024 (2nd Sitting)", url: `${BASE}/09-06-2023/Minutes/2nd_sitting_of_1st_MeetingNIPL_dt_9th_june_2023_compressed__1_.pdf` }] },
  { srNo: "14", date: "26/04/2023", agenda: [{ text: "1st Technical Committee meeting 2023-2024", url: `${BASE}/26-04-2023/Agenda/Agenda_of_1st_Technical_Committee_Meeting.pdf` }], minutes: [{ text: "1st Technical Committee meeting 2023-2024", url: `${BASE}/26-04-2023/Minutes/Technical_1st_Meeting20230523_11230343.pdf` }] },
  { srNo: "15", date: "26/04/2023", agenda: [{ text: "4rth Technical Committee meeting 2022-2023 - 2nd Sitting", url: `${BASE}/26-04-2023/Agenda/Agenda_of_2nd_Sitting_of_4th_Technical_Committee_Meeting.pdf` }], minutes: [{ text: "4rth Technical Committee meeting 2022-2023 - 2nd Sitting", url: `${BASE}/26-04-2023/Minutes/Technical_4_th20230522_18180974_compressed.pdf` }] },
  { srNo: "16", date: "10/03/2023", agenda: [{ text: "4rth Technical Committee meeting 2022-2023", url: `${BASE}/10-03-2023/Agenda/Agenda_of_4th_Technical_Committee_meeting.pdf` }], minutes: [{ text: "4rth Technical Committee meeting 2022-2023", url: `${BASE}/10-03-2023/Minutes/Minutes_of_4th_Technical_Committee_Mettinig_2022_2023_1st_Sitting.pdf` }] },
  { srNo: "17", date: "12/12/2022", agenda: [{ text: "3rd Technical Committee meeting 2022-2023", url: `${BASE}/12-12-2022/Agenda/Agenda_of_3rd_Technical_Committee_Meeting__2021-22_.pdf` }], minutes: [{ text: "3rd Technical Committee meeting 2022-2023", url: `${BASE}/12-12-2022/Minutes/Minutes_of_Third_Technical_Committee__Meeting_2021-22_compressed.pdf` }] },
  { srNo: "18", date: "25/08/2022", agenda: [{ text: "2nd Technical Committee meeting 2022-2023 (2nd Sitting)", url: `${BASE}/25-08-2022/Agenda/Agenda_of_2nd_Meeting__1_.pdf` }], minutes: [{ text: "2nd Technical Committee meeting 2022-2023 (2nd Sitting)", url: `${BASE}/25-08-2022/Minutes/Minutes_of_second_sitting_of_2nd_Technical_Committee_meeting_compressed.pdf` }] },
  { srNo: "19", date: "18/08/2022", agenda: [{ text: "2nd Technical Committee meeting 2022-2023 (1st Sitting)", url: `${BASE}/18-08-2022/Agenda/Agenda_of_2nd_Meeting.pdf` }], minutes: [{ text: "2nd Technical Committee meeting 2022-2023 (1st Sitting)", url: `${BASE}/18-08-2022/Minutes/2nd_Meeting_of_Technical_Committee.pdf` }] },
  { srNo: "20", date: "31/07/2021", agenda: [{ text: "1st Technical Committee Meeting Agenda 2021-22", url: `${BASE}/31-07-2021/Agenda/Agenda1stTechnicalCommiitteeMeeting22092021.pdf` }], minutes: [{ text: "1st Technical Committee Meeting Minutes 2021-22", url: `${BASE}/31-07-2021/Minutes/Minutes1stmeetingofTechnicalCommittee22092021.pdf` }] },
  { srNo: "21", date: "31/10/2020", agenda: [{ text: "6th Technical Committee Meeting 2020-21", url: `${BASE}/31-10-2020/Agenda/Agenda6thTechnicalCommiitteeMeeting202021.pdf` }], minutes: [{ text: "6th Technical Committee Meeting 2020-21", url: `${BASE}/31-10-2020/Minutes/Minutesof6thmeetingofTechnicalCommittee22012021.pdf` }] },
  { srNo: "22", date: "25/07/2020", agenda: [{ text: "5th Technical Committee Meeting 2020-21", url: `${BASE}/25-07-2020/Agenda/Agend5thTechnicalCommiitteeMeeting20202122012021.pdf` }], minutes: [{ text: "5th Technical Committee Meeting 2020-21", url: `${BASE}/25-07-2020/Minutes/5thTechnicalCommitteeMeetingMinutes.pdf` }] },
  { srNo: "23", date: "27/11/2019", agenda: [{ text: "3rd Technical Committee Meeting 2019-20", url: `${BASE}/27-11-2019/Agenda/Agenda_of_3rd_meeting_of_Technical_Committee06012020.pdf` }], minutes: [{ text: "3rd Technical Committee Meeting 2019-20", url: `${BASE}/27-11-2019/Minutes/Minutes_of_3rd_meeting_of_Technical_Committee06012020.pdf` }] },
  { srNo: "24", date: "20/06/2019", agenda: [{ text: "1st Technical Committee Meeting 2019-20", url: `${BASE}/20-06-2019/Agenda/Index_of_1st_meeting_of_Technical_Committee_06012020.pdf` }], minutes: [{ text: "1st Technical Committee Meeting 2019-20", url: `${BASE}/20-06-2019/Minutes/MoM_1st_Technical_Committee-meeting_23072019.pdf` }] },
  { srNo: "25", date: "27/03/2019", agenda: [{ text: "6th Technical Committee Meeting Agenda", url: `${BASE}/27-03-2019/Agenda/Index_of_6th_meeting_of_Technical_Committee_04062019.pdf` }], minutes: [{ text: "6th Technical Committee Meeting Minutes", url: `${BASE}/27-03-2019/Minutes/MoM_6th_Technical_Committee-meeting_04062019.pdf` }] },
  { srNo: "26", date: "17/01/2019", agenda: [{ text: "5th Technical Committee Meeting Agenda", url: `${BASE}/17-01-2019/Agenda/Index_of_5th_meeting_of_Technical_Committee_12032019.pdf` }], minutes: [{ text: "5th Technical Committee Meeting Minutes", url: `${BASE}/17-01-2019/Minutes/MoM_5th_Technical_Committee-meeting_12032019.pdf` }] },
  { srNo: "27", date: "06/10/2018", agenda: [{ text: "4th Technical Committee Meeting Agenda", url: null }], minutes: [{ text: "4th Technical Committee Meeting Minutes", url: `${BASE}/06-10-2018/Minutes/MoM_4th_Technical_Committee-meeting_16112018_0.pdf` }] },
  { srNo: "28", date: "17/02/2018", agenda: [{ text: "4th Technical Committee Meeting Agenda", url: `${BASE}/17-02-2018/Agenda/Agenda_of_4th_meeting_of_Technical_Commiittee23032018.pdf` }], minutes: [{ text: "4th Technical Committee Meeting Minutes", url: `${BASE}/17-02-2018/Minutes/minutes_of_4th_meeting_of_Technical_Commiittee23032018.pdf` }] },
  { srNo: "29", date: "30/06/2018", agenda: [{ text: "3rd Technical Committee Meeting Agenda", url: `${BASE}/30-06-2018/Agenda/Index_of_3rd_meeting_of_Technical_Committee_21072018.pdf` }], minutes: [{ text: "3rd Technical Committee Meeting Minutes", url: null }] },
  { srNo: "30", date: "19/05/2018", agenda: [{ text: "2nd Technical Committee Meeting Agenda", url: `${BASE}/19-05-2018/Agenda/2nd_Technical_Committee_Meeting_agenda_28052018.pdf` }], minutes: [{ text: "2nd Technical Committee Meeting Minutes", url: `${BASE}/19-05-2018/Minutes/2nd_Technical_Committee_Meeting_Minutes_28052018.pdf` }] },
  { srNo: "31", date: "21/04/2018", agenda: [{ text: "1st Technical Committee Meeting Agenda", url: `${BASE}/21-04-2018/Agenda/Technical_Commitee_Meeting_Agenda_21_4_18041_22052018.pdf` }], minutes: [{ text: "1st Technical Committee Meeting Minutes", url: `${BASE}/21-04-2018/Minutes/Technical_Commitee_Meeting_Minutes_21_4_18041_22052018.pdf` }] },
];

const circulars = [
  { id: "c1", title: "MoEF & CC Notification for change in product-mix_ dated 23.11.2016", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Technical-Committee-Pollution-Load/Circulars/MoEF%20&%20CC%20Notification%20for%20change%20in%20product-mix_%20dated%2023.11.2016.pdf" },
  { id: "c2", title: "Office memorandum for constitution of expert TECHNICAL COMMITTEE, for certification about _NO INCREASE IN POLLUTION LOAD_ for getting exemption from going through the entire EIA process", date: "2019-03-12", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Technical-Committee-Pollution-Load/Circulars/OFFICE~1.PDF" },
  { id: "c3", title: "Modified OM for Constitution of expert TECHNICAL COMMITTEE, for certification about _NO INCREASE IN POLLUTION LOAD_ for getting exemption from going through the entire EIA process", date: "2019-03-12", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Technical-Committee-Pollution-Load/Circulars/MODIFI~1.PDF" },
  { id: "c4", title: "Office Memorandum for Empanelment of Environmental Auditors as per the Amendment to EIA Notification of MoEF & CC dated 23.11.2016", date: "2019-03-12", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Technical-Committee-Pollution-Load/Circulars/Office%20Memorandum%20for%20Empanelment%20of%20Environmental%20Auditors%20as%20per%20the%20Amendment%20to%20EIA%20Notification%20of%20MoEF%20&%20CC%20dated%2023.11.2016.pdf" },
  { id: "c5", title: "Office memorandum for Procedure for obtaining permission for change in product-mix under the EIA Notification dated 23rd November, 2016", date: "2019-03-12", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Technical-Committee-Pollution-Load/Circulars/Office%20memorandum%20for%20Procedure%20for%20obtaining%20permission%20for%20change%20in%20product-mix%20under%20the%20EIA%20Notification%20dated%2023rd%20November,%202016.pdf" },
  { id: "c6", title: "Constitution of expert TECHNICAL COMMITEE , for certification about _No INCREASE IN POLLUTION LOAD_ for getting exemption from going through the entire EIA process", date: "2019-03-12", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Technical-Committee-Pollution-Load/Circulars/CONSTI~1.PDF" },
  { id: "c7", title: "Standard Operating process for obtaining permission for changes in product-mix under the EIA notification dated 02nd march 2021", date: "2019-03-12", pdfUrl: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Technical-Committee-Pollution-Load/Circulars/Standard%20Operating%20process%20for%20obtaining%20permission%20for%20changes%20in%20product-mix%20under%20the%20EIA%20notification%20dated%2002nd%20march%202021.pdf" },
];

export default function TechnicalCommitteeByProducts() {
  const [selectedTab, setSelectedTab] = useState(sidebarTabs[0]);

  const handleTabClick = (tab: string) => {
    setSelectedTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="font-family-helvetica min-h-screen bg-white">
      {/* Banner */}
      <section className="w-full flex justify-center bg-white">
        <div className="w-full max-w-[1282px] px-4">
          <div className="relative w-full h-[200px] md:h-[280px] rounded-t-[24px] md:rounded-t-[48px] overflow-hidden">
            <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: `url(${bannerImage})` }} />
            <div className="absolute inset-0 z-10 bg-cover bg-center blur-sm scale-105" style={{ backgroundImage: `url(${bannerImage})`, WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 70%)", maskImage: "linear-gradient(to bottom, black 0%, transparent 70%)" }} />
            <div className="absolute inset-0 z-20 bg-linear-to-b from-[#00A3FF]/30 via-[#00A3FF]/60 to-white" />
            <div className="relative z-30 flex flex-col items-center justify-center h-full text-center px-4 md:px-6 mt-[-30px]">
              <h1 className="text-[28px] md:text-[40px] font-bold text-[#000000] tracking-tight leading-none mb-8 max-w-[900px]">
                Technical Committee for By-Products and Hazardous Waste Categorization
              </h1>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-10 bg-linear-to-t from-white to-transparent z-40" />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full flex justify-center bg-white py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Sidebar */}
            <div className="w-full lg:w-[320px] flex-shrink-0">
              <div className="flex flex-col gap-4">
                {sidebarTabs.map((tab) => {
                  const isActive = selectedTab === tab;
                  return (
                    <div
                      key={tab}
                      onClick={() => handleTabClick(tab)}
                      className={`flex items-center justify-between px-6 py-5 rounded-[20px] shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] cursor-pointer transition-all duration-200
                        ${isActive ? "border-2 border-[#00A3FF] bg-[#00A3FF]/5" : "border border-gray-300 hover:border-[#00A3FF] hover:text-[#00A3FF]"}`}
                    >
                      <span className={`text-[14px] font-normal transition-colors duration-200 ${isActive ? "text-[#00A3FF] font-medium" : "text-gray-800"}`}>
                        {tab}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="rounded-[24px] p-4 md:p-8 min-h-[400px]">
                <h2 className="text-[24px] font-semibold text-gray-800 mb-6 border-b border-gray-100 pb-4 uppercase">
                  {selectedTab}
                </h2>

                {selectedTab === "Important Circular" ? (
                  <PaginatedSection documents={circulars} />
                ) : (
                  <div className="border border-gray-200 rounded-[25px] overflow-hidden overflow-x-auto shadow-sm">
                    <div className="min-w-[800px]">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr className="border-b border-gray-200 bg-gray-50">
                            <th className="py-4 px-4 text-left text-[14px] font-bold text-gray-700 w-16">Sr.No.</th>
                            <th className="py-4 px-4 text-left text-[14px] font-bold text-gray-700 w-32">Date</th>
                            <th className="py-4 px-4 text-left text-[14px] font-bold text-gray-700">Agenda</th>
                            <th className="py-4 px-4 text-left text-[14px] font-bold text-gray-700">Minutes</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {agendaData.map((row, idx) => (
                            <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-4 px-4 text-[13px] text-gray-600 align-top">{row.srNo}</td>
                              <td className="py-4 px-4 text-[13px] text-gray-700 align-top font-medium whitespace-nowrap">{row.date}</td>
                              <td className="py-4 px-4 text-[13px] align-top">
                                <div className="flex flex-col gap-1">
                                  {row.agenda.map((item, i) =>
                                    item.url ? (
                                      <a key={i} href={item.url} target="_blank" rel="noopener noreferrer" className="text-[#00A3FF] font-medium hover:underline block">{item.text}</a>
                                    ) : (
                                      <span key={i} className="text-gray-400 block">{item.text}</span>
                                    )
                                  )}
                                </div>
                              </td>
                              <td className="py-4 px-4 text-[13px] align-top">
                                <div className="flex flex-col gap-1">
                                  {row.minutes.map((item, i) =>
                                    item.url ? (
                                      <a key={i} href={item.url} target="_blank" rel="noopener noreferrer" className="text-[#00A3FF] font-medium hover:underline block">{item.text}</a>
                                    ) : (
                                      <span key={i} className="text-gray-400 block">{item.text}</span>
                                    )
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
