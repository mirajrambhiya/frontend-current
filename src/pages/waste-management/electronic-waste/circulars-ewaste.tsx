import PageBanner from '../../../components/PageBanner';
import Sidebar from '../../../components/Sidebar';
import { usePdfs } from '../../../components/PdfDisplay';

const CircularsEWaste = () => {
    // CMS PDF Hooks
    const { pdfs: hwPdfs } = usePdfs("/waste-management/electronic-waste/circulars/hazardous-waste");
    const { pdfs: bmwPdfs } = usePdfs("/waste-management/electronic-waste/circulars/bio-medical-waste");
    const { pdfs: mswPdfs } = usePdfs("/waste-management/electronic-waste/circulars/municipal-solid-waste");

    const sections = [
        {
            title: "Circular on Hazardous Waste",
            data: hwPdfs
        },
        {
            title: "Circular on Bio Medical Waste",
            data: bmwPdfs
        },
        {
            title: "Circular on Municipal Solid Waste",
            data: mswPdfs
        }
    ];

    const renderTable = (data: any[]) => {
        if (!data || data.length === 0) {
            return (
                <div className="border border-gray-100 rounded-[20px] p-8 text-center bg-gray-50/50">
                    <p className="text-gray-500 font-medium">No circulars available at this time.</p>
                </div>
            );
        }

        return (
            <div className="border border-gray-200 rounded-[35px] overflow-hidden shadow-sm">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50/50">
                            <th className="py-6 px-6 text-left w-20">
                                <div className="border border-gray-100 rounded-full py-3 px-4 text-center text-[14px] font-semibold bg-white text-gray-700 shadow-sm">
                                    Sr.No
                                </div>
                            </th>
                            <th className="py-6 px-2 text-left w-[120px]">
                                <div className="border border-gray-100 rounded-full py-3 px-6 text-[14px] font-semibold whitespace-nowrap bg-white text-gray-700 shadow-sm">
                                    Date
                                </div>
                            </th>
                            <th className="py-6 px-6 text-left">
                                <div className="border border-gray-100 rounded-full py-3 px-6 text-[14px] font-semibold bg-white text-gray-700 shadow-sm">
                                    Circulars
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 bg-white">
                        {data.map((pdf, idx) => {
                            // The original design had fields for 'department', 'date', etc.
                            // In a generic CMS integration we typically only have 'name' and 'date' from the upload itself
                            // We can use the upload structure date or a fallback
                            const displayDate = pdf.date 
                                ? new Date(pdf.date).toLocaleDateString('en-GB') 
                                : new Date().toLocaleDateString('en-GB');

                            return (
                                <tr key={idx} className="hover:bg-blue-50/30 transition-colors">
                                    <td className="py-5 px-8 text-[13px] text-gray-500 font-bold">{data.length - idx}</td>
                                    <td className="py-5 px-4 text-[13px] text-gray-600 font-medium">
                                        <div className="flex items-center gap-2">
                                            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            {displayDate}
                                        </div>
                                    </td>
                                    <td className="py-5 px-6 text-[14px] leading-relaxed">
                                        <a 
                                            href={pdf.azureUrl} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="text-[#0085E2] hover:text-[#005a9c] hover:underline transition-colors font-medium flex items-center gap-2 group"
                                        >
                                            <svg className="w-4 h-4 text-[#0085E2]/70 group-hover:text-[#005a9c] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                            {pdf.name || pdf.originalName}
                                        </a>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        );
    };

    return (
        <div className="font-family-helvetica min-h-screen bg-white">
            <PageBanner
                title="Waste Management"
            />

            <section className="w-full flex justify-center bg-white py-12">
                <div className="w-full max-w-[1282px] px-4">
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Sidebar */}
                        <Sidebar activeItem="Waste Management" />

                        {/* Content */}
                        <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="rounded-[24px] p-8 min-h-[400px] border border-gray-100 shadow-sm bg-white relative space-y-12">
                                {sections.map((section, index) => (
                                    <div key={index}>
                                        <h1 className="text-[24px] font-bold text-gray-900 uppercase mb-8 border-b border-gray-200 pb-4">
                                            {section.title}
                                        </h1>
                                        {renderTable(section.data)}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CircularsEWaste;
