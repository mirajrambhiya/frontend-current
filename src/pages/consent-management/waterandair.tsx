import { useState } from "react";
import DocumentCard from "../../components/DocumentCard";

const standingorders = "/assets/standingorders.svg";

// Sidebar tabs for Water and Air consent
const sidebarTabs = [
  "Fees",
  "Document to be submitted",
  "Schedule",
  "Circulars",
  "Procedures",
  "Delegation of power",
];


function FeesContent() {
  return (
    <div className="text-[14px] text-gray-700 leading-relaxed">
      <p className="mb-4">
        Under the provisions of these Acts, an entrepreneur running or establishing any industry or process, and discharging effluent/emitting pollutants into any water resources or on land/air and polluting thereby the environmental water/air is required to obtain consent, which needs to be obtained in two phases;
      </p>
      <ul className="list-disc pl-5 space-y-3 mb-6">
        <li><span className="font-semibold">Consent to Establish:</span> This consent is to be obtained prior to establishing any industry or process.</li>
        <li><span className="font-semibold">Consent to Operate:</span> Once the industry or process plant is established along the required pollution control systems, the entrepreneur is required to obtain consent to operate the unit. This consent is given for a particular period, which needs to be renewed regularly.</li>
      </ul>
      <p className="font-semibold text-gray-800 mb-2">Delegations of Powers to Grant Consent:</p>
      <p className="mb-6">
        In order to bring simplification and speedy disposal of consent applications, Board has delegated powers to Board Offices, Member Secretary and Consent Appraisal Committee.{" "}
        <a href="https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Management/Consent%20Under%20Water%20&%20Air%20Act/Office%20Order%20dated%2023_12_2020.pdf" className="text-[#00A3FF] hover:underline">(Office Order dated 23/12/2020)</a>
      </p>
      <div className="border border-gray-200 rounded-[15px] overflow-hidden mb-8 overflow-x-auto">
        <table className="w-full border-collapse min-w-[800px] text-[13px]">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="py-3 px-3 text-left font-semibold text-gray-700 w-10">Sr.No.</th>
              <th className="py-3 px-3 text-left font-semibold text-gray-700">Authority</th>
              <th className="py-3 px-3 text-left font-semibold text-gray-700">Red Category</th>
              <th className="py-3 px-3 text-left font-semibold text-gray-700">Orange Category</th>
              <th className="py-3 px-3 text-left font-semibold text-gray-700">Green Category</th>
              <th className="py-3 px-3 text-left font-semibold text-gray-700">Consent and authorization to Urban Local Bodies including cantonment Boards and other planning authorities</th>
              <th className="py-3 px-3 text-left font-semibold text-gray-700">Infrasture Projects such as townships, IT Parks, SEZ, Highways irrigation Projects, Building and construction projects</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr className="hover:bg-gray-50/50"><td className="py-3 px-3 align-top">1</td><td className="py-3 px-3 align-top">Sub Regional Officer</td><td className="py-3 px-3 align-top">-</td><td className="py-3 px-3 align-top">-</td><td className="py-3 px-3 align-top">Upto Rs.100 crores</td><td className="py-3 px-3 align-top">'C' Class Municipal Council.</td><td className="py-3 px-3 align-top">-</td></tr>
            <tr className="hover:bg-gray-50/50"><td className="py-3 px-3 align-top">2</td><td className="py-3 px-3 align-top">Regional Officer</td><td className="py-3 px-3 align-top">Up to Rs. 10 Crores Excluding industries listed in annexure A</td><td className="py-3 px-3 align-top">Upto Rs.150 Crores</td><td className="py-3 px-3 align-top">Above Rs.100 crores upto Rs.500 crores</td><td className="py-3 px-3 align-top">'B' Class Municipal Councils and Cantonment Boards</td><td className="py-3 px-3 align-top">Upto Rs.25 crores</td></tr>
            <tr className="hover:bg-gray-50/50"><td className="py-3 px-3 align-top">3</td><td className="py-3 px-3 align-top">Head Of Departments</td><td className="py-3 px-3 align-top">Above Re.10 crores upto Rs.50 crores</td><td className="py-3 px-3 align-top">Above Rs. 150 crores upto Rs.500 crores</td><td className="py-3 px-3 align-top">Above Rs. 500 Crs upto Rs.1000 Crores</td><td className="py-3 px-3 align-top">A- Class Municipal Councils and Cantonment Boards</td><td className="py-3 px-3 align-top">Above Rs. 25 crores upto Rs.100 crores</td></tr>
            <tr className="hover:bg-gray-50/50"><td className="py-3 px-3 align-top">4</td><td className="py-3 px-3 align-top">Consent Committee</td><td className="py-3 px-3 align-top">Above Ra.50 crores upto Rs.150 crores</td><td className="py-3 px-3 align-top">Above Rs.500 crores upto Rs.1500 crores</td><td className="py-3 px-3 align-top">Above Rs.1000 crores upto Re.4000 crores</td><td className="py-3 px-3 align-top">All Municipal Corporation</td><td className="py-3 px-3 align-top">Above Rs.100 crores upto Rs.750 crores</td></tr>
            <tr className="hover:bg-gray-50/50"><td className="py-3 px-3 align-top">5</td><td className="py-3 px-3 align-top">Consent Appraisal Committee</td><td className="py-3 px-3 align-top">More than Rs.150 crores</td><td className="py-3 px-3 align-top">More than Re.1500 crores</td><td className="py-3 px-3 align-top">More than Rs.4000 crores</td><td className="py-3 px-3 align-top">-</td><td className="py-3 px-3 align-top">More than Rs.750 crores</td></tr>
          </tbody>
        </table>
      </div>
      <p className="font-semibold text-gray-800 mb-2">Note:-</p>
      <ul className="list-disc pl-5 space-y-3 mb-8">
        <li>Where Stringent legal action like prosecution /Final Closure direction have been given in the past one year, the cases of grant of renewal will be referred to next higher authority for all category of industry for grant or refusal of Consent.</li>
        <li>All figures mentioned above are pertaining to Capital investment. The capital investment including land, building, plant and machinery, without depreciation shall be considered as per C.A. Certificate/Annual report.</li>
        <li>the applications under the delegated power of RO should be processed by respective are SRO and submitted to RO for decision. similarly, the applications under the preview of SRO delegated powers shall be processed by FO.</li>
        <li>The cases involved in any court case, in ecological fragile areas like Dahanu, Matheran, Mahabaleshwar, Panchgani, Murud Jangira etc; RRZ; Bhatsa area; cases of Registration of recyclers & reprocessors be dealth with approval of Member Secretary.</li>
      </ul>
      <h2 className="text-[16px] font-bold text-gray-800 text-center mb-2">Annexure A</h2>
      <p className="text-[13px] font-bold text-gray-800 text-center mb-4 uppercase">List Industries Excluded From Delegation Of Consent And Authorization Management To Regional Officers</p>
      <ol className="list-decimal pl-5 space-y-2 mb-10 text-[13px]">
        <li>Projects requiring Environmental Clearance from Gal and GoM.</li>
        <li>All application of CRZ or other restricted areas.</li>
        <li>Thermal Power plants</li>
        <li>Sponge iron plants</li>
        <li>Fertilizer excluding organic bio-fertilizer and formulation.</li>
        <li>Common Effluent Treatment Plants (CETP) / Common Hazardous Waste Treatment Storage And Disposal Facility (CHWTSDF) / Common Bio-Medical Waste Treatment Facility (CBMWTDF)/ Common MSWTSD Facility</li>
        <li>Industries having electroplating, Electrical Arc, induction, Cupola and Blast Furnaces.</li>
        <li>Distillery (Molasses Based)</li>
        <li>Coke Oven</li>
        <li>Bulk Drug</li>
        <li>Pesticide Technical</li>
        <li>Cement</li>
        <li>Tanneries</li>
        <li>Slaughterhouses</li>
        <li>Dyes and Dyes intermediates</li>
        <li>Pigment and Paint manufacturing</li>
        <li>Petrochemical Refinery and Petrochemicals</li>
      </ol>
      <a href="https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Management/Consent%20Under%20Water%20&%20Air%20Act/Revision%20of%20Consent%20Fee%20w.e.f.%2025_08_2011%20Govt.of%20Mah.%20G.R.%20dated%2025_08_2011.pdf" className="text-[#00A3FF] hover:underline">
        <h2 className="text-[20px] font-semibold text-gray-800 mb-6 underline">
          Revision of Consent Fee w.e.f. 25/08/2011 Govt.of Mah. G.R. dated 25/08/2011
        </h2>
      </a>
      <h3 className="text-[16px] font-semibold text-gray-800 mb-4">Fees for combined consent for one term under Water and Air Acts</h3>
      <p className="mb-6">
        The entrepreneurs need to pay the consent fees to the Board as per the statement given below. These fees are payable in form of Demand Draft at any Nationalised bank at respective Sub-Regional office or Regional office or at head quarter along with the completed prescribed form. The term of consent for Red, Orange and Green category of Industry is one, two and three years respectively. The industries can also obtain the consent for extended period up to 5 terms by paying proportionate fees.
      </p>
      <h3 className="text-[14px] font-semibold text-gray-800 mb-4 uppercase italic">Fees For Consent To Establish (Rs.)</h3>
      <div className="border border-gray-200 rounded-[20px] md:rounded-[35px] overflow-hidden mb-12 overflow-x-auto">
        <table className="w-full border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="py-4 px-6 text-left text-[13px] font-semibold text-gray-600">Capital Investment</th>
              <th className="py-4 px-6 text-left text-[13px] font-semibold text-gray-600">Amount (Rs.)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr><td className="py-4 px-6">More than 100 Crs.</td><td className="py-4 px-6 text-[#0085E2]">0.02% of Capt. Invest.</td></tr>
            <tr><td className="py-4 px-6">75 Crs. to 100 Crs.</td><td className="py-4 px-6 text-[#0085E2]">1,25,000/-</td></tr>
            <tr><td className="py-4 px-6">50 Crs. to 75 Crs.</td><td className="py-4 px-6 text-[#0085E2]">1,00,000/-</td></tr>
            <tr><td className="py-4 px-6">25 Crs. to 50 Crs.</td><td className="py-4 px-6 text-[#0085E2]">75,000/-</td></tr>
            <tr><td className="py-4 px-6">10 Crs. to 25 Crs.</td><td className="py-4 px-6 text-[#0085E2]">50,000/-</td></tr>
            <tr><td className="py-4 px-6">5 Crs. to 10 Crs.</td><td className="py-4 px-6 text-[#0085E2]">25,000/-</td></tr>
            <tr><td className="py-4 px-6">1 Cr. to 5 Crs.</td><td className="py-4 px-6 text-[#0085E2]">15,000/-</td></tr>
            <tr><td className="py-4 px-6">60 Lakhs to 1 Cr.</td><td className="py-4 px-6 text-[#0085E2]">5,000/-</td></tr>
            <tr><td className="py-4 px-6">10 Lakhs to 60 Lakhs</td><td className="py-4 px-6 text-[#0085E2]">1,500/-</td></tr>
            <tr><td className="py-4 px-6">Below 10 Lakhs</td><td className="py-4 px-6 text-[#0085E2]">500/-</td></tr>
          </tbody>
        </table>
      </div>
      <h3 className="text-[14px] font-semibold text-gray-800 mb-4 uppercase italic">B) Urban Local Bodies (Under water Act)</h3>
      <div className="border border-gray-200 rounded-[20px] md:rounded-[35px] overflow-hidden mb-12 overflow-x-auto">
        <table className="w-full border-collapse min-w-[500px]">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="py-4 px-6 text-left text-[13px] font-semibold text-gray-600">Authority</th>
              <th className="py-4 px-6 text-left text-[13px] font-semibold text-gray-600">Amount (Rs.)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr><td className="py-4 px-6">Municipal Corporation</td><td className="py-4 px-6 text-[#0085E2]">1,00,000/-</td></tr>
            <tr><td className="py-4 px-6">Municipal Council Class-A</td><td className="py-4 px-6 text-[#0085E2]">50,000/-</td></tr>
            <tr><td className="py-4 px-6">Municipal Council Class-B</td><td className="py-4 px-6 text-[#0085E2]">5,000/-</td></tr>
            <tr><td className="py-4 px-6">Municipal Council Class-C</td><td className="py-4 px-6 text-[#0085E2]">2,000/-</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function WaterAndAir() {
  const [selectedTab, setSelectedTab] = useState(sidebarTabs[0]);

  const handleTabClick = (tab: string) => {
    setSelectedTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="font-family-helvetica">
      {/* Top Banner Section */}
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
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 0%, transparent 70%)",
                maskImage:
                  "linear-gradient(to bottom, black 0%, transparent 70%)",
              }}
            />
            <div className="absolute inset-0 z-20 bg-linear-to-b from-[#00A3FF]/30 via-[#00A3FF]/60 to-white" />

            <div className="relative z-30 flex flex-col items-center justify-center h-full text-center px-6 mt-[-20px] md:mt-[-30px]">
              <h1 className="text-[24px] md:text-[40px] font-bold text-[#000000] tracking-tight leading-tight mb-4 md:mb-8 text-center">
                Water & Air Consent Fees / Delegation of Power
              </h1>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-10 bg-linear-to-t from-white to-transparent z-40" />
          </div>
        </div>
      </section>

      {/* Main Content with Sidebar */}
      <section className="w-full flex justify-center bg-white py-8 md:py-12">
        <div className="w-full max-w-[1282px] px-4">
          <div className="flex flex-col lg:flex-row gap-8 md:gap-12">
            {/* Left Sidebar */}
            <div className="w-full lg:w-[280px] flex-shrink-0">
              <div className="flex flex-col gap-3 md:gap-4">
                {sidebarTabs.map((tab) => {
                  const isActive = selectedTab === tab;
                  return (
                    <div
                      key={tab}
                      onClick={() => handleTabClick(tab)}
                      className={`flex items-center justify-between px-4 md:px-6 py-4 md:py-5 rounded-[15px] md:rounded-[20px] shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] cursor-pointer transition-all duration-200
                                                ${
                                                  isActive
                                                    ? "border-2 border-[#00A3FF] bg-[#00A3FF]/5"
                                                    : "border border-gray-300 hover:border-[#00A3FF] hover:text-[#00A3FF]"
                                                }`}
                    >
                      <span
                        className={`text-[14px] font-normal transition-colors duration-200 ${isActive ? "text-[#00A3FF] font-medium" : "text-gray-800"}`}
                      >
                        {tab}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Content Area */}
            <div className="flex-1">
              <div className="rounded-[24px] p-0 md:p-8 min-h-[400px]">
                {selectedTab === "Fees" || selectedTab === "Circulars" || selectedTab === "Delegation of power" ? (
                  <FeesContent />
                ) : selectedTab === "Document to be submitted" ? (
                  <div className="text-[14px] text-gray-700 leading-relaxed">
                    <h2 className="text-[18px] font-semibold text-gray-800 mb-6 underline">
                      Information to be submitted with the Application
                    </h2>
                    <p className="mb-6">
                      The following information shall be submitted along with
                      the consent application form for the speedy processing.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="font-bold mb-4">
                          For Consent to establish:
                        </h3>
                        <ul className="list-disc pl-5 space-y-2">
                          <li>
                            CA Certificate | Balance Sheet | Capital Investment
                          </li>
                          <li>Manufacturing Process</li>
                          <li>Industry Registration</li>
                          <li>Land Ownership Certificate</li>
                          <li>Detailed proposal of pollution control system</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-bold mb-4">Optional Documents:</h3>
                        <ul className="list-disc pl-5 space-y-2">
                          <li>Local Body (Planning Authority) NOC</li>
                        </ul>
                      </div>
                    </div>

                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                      <DocumentCard
                        document={{ id: 1, title: "Application Form", pdfUrl:"https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Management/Consent%20Under%20Water%20&%20Air%20Act/Application%20Form.pdf" }}
                        wide={false}
                      />
                      <DocumentCard
                        document={{ id: 2, title: "Bank Guarantee format",
                          pdfUrl:"https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Management/Consent%20Under%20Water%20&%20Air%20Act/Bank%20Guarantee%20format.pdf"
                         }}
                        wide={false}
                      />
                      <DocumentCard
                        document={{
                          id: 3,
                          title:
                            "Format for Resolution to be obtained from Board of Directors/Authorized Signatories",
                            pdfUrl:"https://mpcb.blob.core.windows.net/mpcb-website-pdfs/Consent%20Management/Consent%20Under%20Water%20&%20Air%20Act/Format%20for%20Resolution%20to%20be%20obtained%20from%20Board%20of%20Directors_Authorized%20Signatories.pdf"
                        }}
                        wide={true}
                      />
                    </div>
                  </div>
                ) : selectedTab === "Schedule" ? (
                  <div className="text-[14px] text-gray-700 leading-relaxed">
                    <div className="border border-gray-200 rounded-[15px] overflow-hidden overflow-x-auto">
                      <table className="w-full border-collapse min-w-[700px] text-[13px]">
                        <thead>
                          <tr className="border-b border-gray-200 bg-gray-50">
                            <th className="py-3 px-3 text-left font-semibold text-gray-700">Sr.No</th>
                            <th className="py-3 px-3 text-left font-semibold text-gray-700">Details</th>
                            <th className="py-3 px-3 text-left font-semibold text-gray-700">Time to complete the work</th>
                            <th className="py-3 px-3 text-left font-semibold text-gray-700">Concern Officer &amp; Address</th>
                            <th className="py-3 px-3 text-left font-semibold text-gray-700">Remarks</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top text-[#00A3FF]">1.</td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">Applications for consent under Water, Air &amp; Hazardous Waste will be available on Rs.50/- in Sub-Regional Offices</td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">Office Working Days 11:00 A.M. to 1:00 P.M. &amp; 2:00 P.M. to 4:00 P.M.</td>
                            <td className="py-3 px-3 align-top">Sub-Regional Officers Office</td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top">2.</td>
                            <td className="py-3 px-3 align-top">Acceptance of application &amp; Receipt</td>
                            <td className="py-3 px-3 align-top">Same Day</td>
                            <td className="py-3 px-3 align-top">Sub-Regional Officers Office</td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top">3.</td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">Time to Communicate the discrepancies to applicant</td>
                            <td className="py-3 px-3 align-top">Three days</td>
                            <td className="py-3 px-3 align-top">Sub-Regional Officers Office</td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50 bg-gray-50/30">
                            <td className="py-3 px-3 align-top text-[#00A3FF]" colSpan={1}>Time for Verification of site &amp; other Technical details after Completion of discrepancies</td>
                            <td className="py-3 px-3 align-top">Fifteen days</td>
                            <td className="py-3 px-3 align-top">Field Officer Of Concern Sub-Regional Office</td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top">5.</td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">Time for Grant of Consent after verification (Based on Capital Investment)</td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top">a</td>
                            <td className="py-3 px-3 align-top">Simplified Consent(Pollution free SSI)</td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">Three days (After completion of Descripancies &amp; Verification Report)</td>
                            <td className="py-3 px-3 align-top">Sub-Regional Officer</td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top">b</td>
                            <td className="py-3 px-3 align-top">Green Consent- Investment</td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top">Rs.3 Crores</td>
                            <td className="py-3 px-3 align-top">Six days</td>
                            <td className="py-3 px-3 align-top">Sub-Regional Officer</td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top text-[#00A3FF]">Rs.3 Crores to 10 Crores</td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">• One &amp; Half Month</td>
                            <td className="py-3 px-3 align-top">Regional Officer</td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top text-[#00A3FF]">Rs.10 Crores to 500 Crores</td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">• Two Months</td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">Member Secretary, M.P.C.Board, Mumbai</td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top text-[#00A3FF]">Above Rs.500 Crores</td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">• Consent Appraisal Committee M.P.C. Board, Mumbai</td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top">c</td>
                            <td className="py-3 px-3 align-top">Orange Consent-Investment</td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top">Upto Rs.5 Crores</td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">• One &amp; Half Month</td>
                            <td className="py-3 px-3 align-top">Regional Officer</td>
                            <td className="py-3 px-3 align-top">• One Month After receipt of minutes of Consent Appraisal Committee</td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top text-[#00A3FF]">Rs.5 Crores to 100 Crores</td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">• Two Months</td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">Member Secretary, M.P.C.Board, Mumbai</td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top text-[#00A3FF]">Above Rs.100 Crores</td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">• One Month After receipt of minutes of Consent Appraisal Committee</td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">• Consent Appraisal Committee M.P.C.Board, Mumbai</td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top">d</td>
                            <td className="py-3 px-3 align-top">Red Consent-Investment</td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top">Upto Rs.15 Crores</td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">• Two Months</td>
                            <td className="py-3 px-3 align-top">Member Secretary, M.P.C.Board, Mumbai</td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-3 align-top text-[#00A3FF]">Above Rs.15 Crores</td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top text-[#00A3FF]">• Consent Appraisal Committee M.P.C.Board, Mumbai</td>
                            <td className="py-3 px-3 align-top"></td>
                            <td className="py-3 px-3 align-top"></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : selectedTab === "Procedures" ? (
                  <div className="text-[14px] text-gray-700 leading-relaxed space-y-8">
                    {/* Consent to Establish */}
                    <div>
                      <h2 className="text-[16px] font-bold text-green-600 mb-4">CONSENT TO ESTABLISH PROCEDURE:</h2>
                      <ul className="space-y-3 list-none">
                        <li className="flex gap-2">
                          <span className="text-gray-400 mt-1 shrink-0">●</span>
                          <span>Applicant registers on the online website to{" "}
                            <a href="http://www.ecmpcb.in/" target="_blank" rel="noopener noreferrer" className="text-[#00A3FF] hover:underline">http://www.ecmpcb.in/</a>
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400 mt-1 shrink-0">●</span>
                          <span>Applicants are not required to visit any of the MPCB offices at any stage of the application process. The online system offers the functionality of one-time mobile verification for the applicant &amp; one-time online document verification by the Department as a part of the registration procedure</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400 mt-1 shrink-0">●</span>
                          <span>Once registered, applicant files application online.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400 mt-1 shrink-0">●</span>
                          <span>Then the application is shown as "Document Pending", 4 compulsory documents need to upload online then the status changes to "Payment Pending". Industry will have to pay the fees online as per fees structure{" "}
                            <a href="http://www.mpcb.gov.in/water-air-act" target="_blank" rel="noopener noreferrer" className="text-[#00A3FF] hover:underline">http://www.mpcb.gov.in/water-air-act</a>{" "}
                            Industry will have to update the payment details and on approval of application changes to "Payment Approved".
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400 mt-1 shrink-0">●</span>
                          <span>SRO assign the application to Field officer. Once the field officer reviews the application, he/she Push the application through the Integrated Management information system (IMIS), the application status changes to "In Process". Field officer scrutinize the application, visit the industry (for establishment and first operate) &amp; put their recommendation / visit report and submit it to Sub Regional Officer.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400 mt-1 shrink-0">●</span>
                          <span>Now depending upon the category and the Capital Investment of the industry the application is forwarded through IMIS as per delegation of power. Refer below link:{" "}
                            <a href="http://www.mpcb.gov.in/water-air-act" target="_blank" rel="noopener noreferrer" className="text-[#00A3FF] hover:underline">http://www.mpcb.gov.in/water-air-act</a>{" "}
                            The concerned authority will scrutinize the application, if it is fine then the application is granted in IMIS and then status will be changed to "Approved" on the online portal followed by uploading the signed consent copy. Otherwise if the application is not fine, then the application is rejected in IMIS and notify the Entrepreneur by marking the application status as "Rejected". Industry can download the consent copy from online portal.
                          </span>
                        </li>
                      </ul>
                    </div>

                    {/* Consent to Operate */}
                    <div>
                      <h2 className="text-[16px] font-bold text-green-600 mb-4">CONSENT TO OPERATE PROCEDURE:</h2>
                      <ul className="space-y-3 list-none">
                        <li className="flex gap-2">
                          <span className="text-gray-400 mt-1 shrink-0">●</span>
                          <span>Once registered, applicant files application online.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400 mt-1 shrink-0">●</span>
                          <span>Then the application is shown as "Document Pending", 4 compulsory documents need to upload online then the status changes to "Payment Pending". Industry will have to pay the fees online as per fees structure{" "}
                            <a href="http://www.mpcb.gov.in/water-air-act" target="_blank" rel="noopener noreferrer" className="text-[#00A3FF] hover:underline">http://www.mpcb.gov.in/water-air-act</a>{" "}
                            Industry will have to update the payment details and on approval of application changes to " Payment Approved".
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400 mt-1 shrink-0">●</span>
                          <span>SRO assign the application to Field officer. Once the field officer reviews the application, he/she Push the application through the Internal Management information system (IMIS), the application status changes to " In Process". Field officer scrutinize the application &amp; put their recommendation and submit it to Sub Regional Officer.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400 mt-1 shrink-0">●</span>
                          <span>Now depending upon the category and the Capital Investment of the industry the application is forwarded through IMIS as per delegation of power. Refer below link:{" "}
                            <a href="http://www.mpcb.gov.in/water-air-act" target="_blank" rel="noopener noreferrer" className="text-[#00A3FF] hover:underline">http://www.mpcb.gov.in/water-air-act.</a>
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-400 mt-1 shrink-0">●</span>
                          <span>The concerned authority will scrutinize the application, if it is fine then the application is granted in IMIS and then status will be changed to " Approved" on the online portal followed by uploading the signed consent copy. Otherwise if the application is not fine, then the application is rejected in IMIS and notify the Entrepreneur by marking the application status as " Rejected ". Industry can download the consent copy from online portal.</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="text-[14px] text-gray-700 leading-relaxed min-h-[400px] flex items-center justify-center border-2 border-dashed border-gray-100 rounded-[35px]">
                    <div className="text-center">
                      <h2 className="text-[20px] font-semibold text-gray-400 mb-2">
                        {selectedTab}
                      </h2>
                      <p className="text-gray-400 italic">
                        This section is currently under development.
                      </p>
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

export default WaterAndAir;
