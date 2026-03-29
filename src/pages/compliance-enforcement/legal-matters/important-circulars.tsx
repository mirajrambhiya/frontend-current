import PageBanner from "../../../components/PageBanner";

interface CircularData {
  date: string;
  department: string;
  circulars: string;
  link: string;
}

const importantCircularsData: CircularData[] = [
  {
    date: "19/01/2013",
    department: "P&L Div.",
    circulars:
      "Terms of Reference /Mandate of the Committees constituted in compliance of the order passed by the Hon'ble High Court of Judicature at Mumbai in the Writ Petition No. 17/2011 filed by Nicholas Almeida V/s. State ofMaharashtra & Ors.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/TERMSO~1.PDF",
  },
  {
    date: "18/01/2013",
    department: "P&LDiv",
    circulars:
      "Corrigendum-Clarification in respect of imposition of lapse period consent fee and delayed payment charges in respect of grant of consent/Authorization under various Environmental Law..",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/CORRIG~1.PDF",
  },
  {
    date: "14/01/2013",
    department: "P&L Divn.",
    circulars: "Uniform guidelines for obtaining Bank Guarantees from CETPs.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Uniform%20guidelines%20for%20obtaining%20Bank%20Guarantees%20from%20CETPs.pdf",
  },
  {
    date: "14/01/2013",
    department: "P&L Divn.",
    circulars:
      "Review meeting regarding performance of CETPs was held in the Head Office of the Board on 21.12.2013.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Review%20meeting%20regarding%20performance%20of%20CETPs%20was%20held%20in%20the%20Head%20Office%20of%20the%20Board%20on%2021.12.2013.pdf",
  },
  {
    date: "01/01/2013",
    department: "P&L Divn.",
    circulars:
      "Writ Petition (Civil) No.657/1995 Research Foundation for Science Technology and Natural Resource Policy.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Writ%20Petition%20(Civil)%20No.657_1995%20Research%20Foundation%20for%20Science%20Technology%20and%20Natural%20Resource%20Policy.pdf",
  },
  {
    date: "15/12/2012",
    department: "P&L Divn.",
    circulars:
      "Procedure for processing of application for grant of Consent to Establish /Operate under the purview of HQ.",
    link: "",
  },
  {
    date: "05/12/2012",
    department: "P&L Divn.",
    circulars:
      "Review of imposition of lapse period consent fee and delayed payment charges in respect of grant of consent /Authorisation under various Environmental Law.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Review%20of%20imposition%20of%20lapse%20period%20consent%20fee%20and%20delayed%20payment%20charges%20in%20respect%20of%20grant%20of%20consent%20_Authorisation%20under%20various%20Environmental%20Law.pdf",
  },
  {
    date: "01/09/2012",
    department: "Legal",
    circulars:
      "Amendment-Scheme of auto renewal of Consents based on self-certification.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Amendment-Scheme%20of%20auto%20renewal%20of%20Consents%20based%20on%20self-certification.pdf",
  },
  {
    date: "25/06/2012",
    department: "Legal",
    circulars:
      "Procedure for assessment of Cess as per the provisions contained in Section 6 of the Water(P&CP) Cess Act, 1977.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Procedure%20for%20assessment%20of%20Cess%20as%20per%20the%20provisions%20contained%20in%20Section%206%20of%20the%20Water(P&CP)%20Cess%20Act,%201977.pdf",
  },
  {
    date: "19/06/2012",
    department: "Legal",
    circulars:
      "Validity period for Commissioning of the project in the Consent to Establish.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Validity%20period%20for%20Commissioning%20of%20the%20project%20in%20the%20Consent%20to%20Establish.pdf",
  },
  {
    date: "27/04/2012",
    department: "Legal",
    circulars:
      "Procedure for Public Consultation for projects falling under para 8(v) of CRZ Notificatin,2011.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Procedure%20for%20Public%20Consultation%20for%20projects%20falling%20under%20para%208(v)%20of%20CRZ%20Notificatin,2011.pdf",
  },
  {
    date: "11/04/2012",
    department: "Legal",
    circulars:
      "Review of imposition of Penal Charges 10 times of Consent Fees in respect of Industries directly applying for Consent to Operate without obtaining Consent to Establish and illegally operating the Activity thereby adversely affects environment.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/REVIEW~3.PDF",
  },
  {
    date: "20/03/2012",
    department: "Legal",
    circulars:
      "Procedure for issurance of refusal/revocation order and reconsideration of cases on the basis of further compliance/ remand back the Appellate Authority/review of those orders by Competent Authority on account of the merit of the case.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/PROCED~2.PDF",
  },
  {
    date: "01/02/2012",
    department: "Legal",
    circulars: "Order for Constitution of Appellate Committee.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Order%20for%20Constitution%20of%20Appellate%20Committee.pdf",
  },
  {
    date: "13/12/2011",
    department: "Legal",
    circulars:
      "Grant of Consent of Sugar, Co-generation, distilleries those are within same premises.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Grant%20of%20Consent%20of%20Sugar,%20Co-generation,%20distilleries%20those%20are%20within%20same%20premises.pdf",
  },
  {
    date: "13/12/2011",
    department: "Legal",
    circulars:
      "Revision of professional charges for appointment of Advocates for defending Board's interest in various Courts of law.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Revision%20of%20professional%20charges%20for%20appointment%20of%20Advocates%20for%20defending%20Board's%20interest%20in%20various%20Courts%20of%20law.pdf",
  },
  {
    date: "03/12/2011",
    department: "Legal",
    circulars:
      "Circular on NoCs for Establishment/Expansion of Industrial Units in the CETPs Areas,where the CETPs are not working Satisfactorily",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Circular%20on%20NoCs%20for%20Establishment_Expansion%20of%20Industrial%20Units%20in%20the%20CETPs%20Areas,where%20the%20CETPs%20are%20not%20working%20Satisfactorily.pdf",
  },
  {
    date: "11/10/2011",
    department: "Legal",
    circulars: "RTI order",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/RTI%20order.pdf",
  },
  {
    date: "18/06/2011",
    department: "Legal",
    circulars:
      "राज्य शासनाचा पर्यावरण अनुमतीबाबतचा दिनांक07/08/1997 चा शासन निर्णय रद्द करण्याबाबत.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/%E0%A4%B0%E0%A4%BE%E0%A4%9C%E0%A5%8D%E0%A4%AF%20%E0%A4%B6%E0%A4%BE%E0%A4%B8%E0%A4%A8%E0%A4%BE%E0%A4%9A%E0%A4%BE%20%E0%A4%AA%E0%A4%B0%E0%A5%8D%E0%A4%AF%E0%A4%BE%E0%A4%B5%E0%A4%B0%E0%A4%A3%20%E0%A4%85%E0%A4%A8%E0%A5%81%E0%A4%AE%E0%A4%A4%E0%A5%80%E0%A4%AC%E0%A4%BE%E0%A4%AC%E0%A4%A4%E0%A4%9A%E0%A4%BE%20%E0%A4%A6%E0%A4%BF%E0%A4%A8%E0%A4%BE%E0%A4%82%E0%A4%9507_08_1997%20%E0%A4%9A%E0%A4%BE%20%E0%A4%B6%E0%A4%BE%E0%A4%B8%E0%A4%A8%20%E0%A4%A8%E0%A4%BF%E0%A4%B0%E0%A5%8D%E0%A4%A3%E0%A4%AF%20%E0%A4%B0%E0%A4%A6%E0%A4%A6%20%E0%A4%95%E0%A4%B0%E0%A4%A3%E0%A5%8D%E0%A4%AF%E0%A4%BE%E0%A4%AC%E0%A4%BE%E0%A4%AC%E0%A4%A4.pdf",
  },
  {
    date: "31/05/2011",
    department: "Legal",
    circulars:
      "रेती उत्खननासाठी सक्शन पंप लावण्यासाठी पर्यावरण ना हरकत दाखला मिळणेबाबत.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/%E0%A4%B0%E0%A5%87%E0%A4%A4%E0%A5%80%20%E0%A4%89%E0%A4%A4%E0%A5%8D%E0%A4%96%E0%A4%A8%E0%A4%A8%E0%A4%BE%E0%A4%B8%E0%A4%BE%E0%A4%A0%E0%A5%80%20%E0%A4%B8%E0%A4%95%E0%A5%8D%E0%A4%B6%E0%A4%A8%20%E0%A4%AA%E0%A4%82%E0%A4%AA%20%E0%A4%B2%E0%A4%BE%E0%A4%B5%E0%A4%A3%E0%A5%8D%E0%A4%AF%E0%A4%BE%E0%A4%B8%E0%A4%BE%E0%A4%A0%E0%A5%80%20%E0%A4%AA%E0%A4%B0%E0%A5%8D%E0%A4%AF%E0%A4%BE%E0%A4%B5%E0%A4%B0%E0%A4%A3%20%E0%A4%A8%E0%A4%BE%20%E0%A4%B9%E0%A4%B0%E0%A4%95%E0%A4%A4%20%E0%A4%A6%E0%A4%BE%E0%A4%96%E0%A4%B2%E0%A4%BE%20%E0%A4%AE%E0%A4%BF%E0%A4%B3%E0%A4%A3%E0%A5%87%E0%A4%AC%E0%A4%BE%E0%A4%AC%E0%A4%A4.pdf",
  },
  {
    date: "23/05/2011",
    department: "Legal",
    circulars:
      "Compliance of Various Conditions imposed by the Competent Authority on the MPCB and the provisions of EIA Notifiction2006 by the Hon'ble High Court of Judicature at Mumbai in the Writ Petition No.7050/2010.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/COMPLI~1.PDF",
  },
  {
    date: "27/04/2011",
    department: "Legal",
    circulars:
      "Implementation of provisions of Coastal Regulation zone Notification 2011 issued vide S.O.No.19(E) dated 6th January 2011",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Implementation%20of%20provisions%20of%20Coastal%20Regulation%20zone%20Notification%202011%20issued%20vide%20S.O.No.19(E)%20dated%206th%20January%202011.pdf",
  },
  {
    date: "31/03/2011",
    department: "Legal",
    circulars:
      "Complaint received from Sub Regional Officer, MPCB Ratnagiri in respect of the ill effects/health impacts being casued due to installation of Mobile Tower.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Complaint%20received%20from%20Sub%20Regional%20Officer,%20MPCB%20Ratnagiri%20in%20respect%20of%20the%20ill%20effects_health%20impacts%20being%20casued%20due%20to%20installation%20of%20Mobile%20Tower.pdf",
  },
  {
    date: "11/03/2011",
    department: "Legal",
    circulars: "Implementation of Noise Polution (R&C) Rules,2000",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Implementation%20of%20Noise%20Polution%20(R&C)%20Rules,2000.pdf",
  },
  {
    date: "03/03/2011",
    department: "Legal",
    circulars:
      "Guidelines for use of fly ash, bottom ash or pond ash in the manufacture of bricks and other construction activities for utilization of flyash by the Thermal Power Plants",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/GUIDEL~1.PDF",
  },
  {
    date: "10/02/2011",
    department: "Legal",
    circulars:
      "Clarification regarding grant of Consent for Industrial Units located in Wardha District.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Clarification%20regarding%20grant%20of%20Consent%20for%20Industrial%20Units%20located%20in%20Wardha%20District.pdf",
  },
  {
    date: "06/01/2011",
    department: "Legal",
    circulars:
      "Standing Order- Lapse period consent fee and delayed payment charges from Industries.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Standing%20Order-%20Lapse%20period%20consent%20fee%20and%20delayed%20payment%20charges%20from%20Industries.pdf",
  },
  {
    date: "04/01/2011",
    department: "Legal",
    circulars: 'Misuse of the Trademark / trade name"Xerox"',
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Misuse%20of%20the%20Trademark%20_%20trade%20name_Xerox_.pdf",
  },
  {
    date: "09/12/2010",
    department: "Legal",
    circulars:
      "Initiating appropriate legal actions against the industries operations or processes including industries Association/CETP generating HW and an Action Plan for securing the compliance of Environmental Norms.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/INITIA~1.PDF",
  },
  {
    date: "28/04/2010",
    department: "Legal",
    circulars:
      "Conditions to be imposed in the Consent granted to the Building construction projects.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Conditions%20to%20be%20imposed%20in%20the%20Consent%20granted%20to%20the%20Building%20construction%20projects.pdf",
  },
  {
    date: "24/02/2010",
    department: "Legal",
    circulars:
      "Attendance of Courts for evidence by retired officers of the MPCB.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Attendance%20of%20Courts%20for%20evidence%20by%20retired%20officers%20of%20the%20MPCB.pdf",
  },
  {
    date: "01/08/2009",
    department: "Legal",
    circulars:
      "Procedure /Guidelines for exercising powers delegated under section 33A of the Water(prevention & Control of Pollution)Act, 1974 and under 31A of the Air(prevention & Control of Pollution)Act, 1981",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/PROCED~4.PDF",
  },
  {
    date: "13/11/2009",
    department: "Legal",
    circulars: "Emission Standards for Brick Industry- Notification",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Emission%20Standards%20for%20Brick%20Industry-%20Notification.pdf",
  },
  {
    date: "22/07/2009",
    department: "Legal",
    circulars:
      "Rule passed by the Hon'ble High Court of Judicature at Mumbai in PIL no.42 of 2009 filed by Digi Koli Samaj. Rahivasi Sangh V/s MPCB & Ors.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Rule%20passed%20by%20the%20Hon'ble%20High%20Court%20of%20Judicature%20at%20Mumbai%20in%20PIL%20no.42%20of%202009%20filed%20by%20Digi%20Koli%20Samaj.%20Rahivasi%20Sangh%20V_s%20MPCB%20&%20Ors.pdf",
  },
  {
    date: "23/7/2008",
    department: "Legal",
    circulars:
      "Processing of applications for Consent to Establish/Operate received from IT/ITES Parks",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Processing%20of%20applications%20for%20Consent%20to%20Establish_Operate%20received%20from%20IT_ITES%20Parks.pdf",
  },
  {
    date: "10/5/2008",
    department: "Legal",
    circulars:
      "Proposal for approval of maintaining of Consent Passbook by the Green Category of industries, operations or processes.",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Proposal%20for%20approval%20of%20maintaining%20of%20Consent%20Passbook%20by%20the%20Green%20Category%20of%20industries,%20operations%20or%20processes.pdf",
  },
  {
    date: "13/01/1989",
    department: "Legal",
    circulars: "Law Evidance Sample",
    link: "https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Compliance%20&%20Enforcement/Legal%20Matters/Important%20Circulars/Law%20Evidance%20Sample.pdf",
  },
];

const ImportantCirculars = () => {
  return (
    <>
      <PageBanner
        image="/assets/standingorders.svg"
        title="Important Circulars /Office Orders / Standing Orders"
      />
      <section className="w-full flex justify-center py-8 md:py-16 bg-white font-family-helvetica">
        <div className="w-full max-w-[1282px] px-4">
          <div className="bg-white rounded-[24px] border border-gray-100 p-4 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.03)] min-h-[400px]">
            <h2 className="text-[20px] md:text-[24px] font-bold text-gray-800 mb-6 md:mb-8 border-b border-gray-100 pb-4 uppercase tracking-wide">
              Legal- Circulars (as on 19/01/2013)
            </h2>

            <div className="border border-gray-200 rounded-[20px] md:rounded-[35px] overflow-hidden w-full overflow-x-auto">
              <table className="w-full border-collapse min-w-[800px]">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="py-6 px-6 text-left w-[15%]">
                      <div className="border border-gray-100 rounded-full py-3 px-4 text-center text-[14px] font-semibold bg-gray-50/50">
                        Date
                      </div>
                    </th>
                    <th className="py-6 px-2 text-left w-[15%]">
                      <div className="border border-gray-100 rounded-full py-3 px-6 text-[14px] font-semibold whitespace-nowrap bg-gray-50/50">
                        Department
                      </div>
                    </th>
                    <th className="py-6 px-2 text-left w-[70%]">
                      <div className="border border-gray-100 rounded-full py-3 px-6 text-[14px] font-semibold whitespace-nowrap bg-gray-50/50">
                        Circulars
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {importantCircularsData.map((row, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="py-5 px-8 text-[13px] text-gray-500 font-medium align-top">
                        {row.date}
                      </td>
                      <td className="py-5 px-4 text-[13px] text-gray-700 font-medium align-top">
                        {row.department}
                      </td>
                      <td className="py-5 px-4 text-[13px] font-medium leading-relaxed align-top">
                        <a
                          href={row.link}
                          className="text-[#0085E2] hover:underline hover:text-blue-700 transition-colors"
                        >
                          {row.circulars}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ImportantCirculars;
