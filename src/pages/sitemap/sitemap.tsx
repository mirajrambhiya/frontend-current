import React, { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight, ExternalLink } from "lucide-react";
import PageBanner from "../../components/PageBanner";

// Types matching the menu structure
type MenuItem = {
  label: string;
  path?: string;
  url?: string;
  hasDropdown?: boolean;
  hasPdf?: boolean;
  children?: MenuItem[];
};

type MenuResponse = {
  menu: MenuItem[];
};

const CMS_BACKEND_URL =
  import.meta.env.VITE_CMS_BACKEND_URL || "http://localhost:3001";

const isExternalLink = (target?: string) =>
  !!target && /^https?:\/\//i.test(target);

const Sitemap: React.FC = () => {
  const [menuData, setMenuData] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch(`${CMS_BACKEND_URL}/menu-bar-json`);
        if (!response.ok) {
          throw new Error("Failed to fetch menu data");
        }
        const data: MenuResponse = await response.json();
        setMenuData(data.menu || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load sitemap.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  const renderLink = (item: MenuItem, className = "") => {
    const isExternal = !!item.url || isExternalLink(item.path);
    const href = item.url || item.path || "#";

    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`hover:text-[#0085E2] transition-colors flex items-center gap-1 ${className}`}
        >
          {item.label}
          <ExternalLink size={12} className="opacity-70" />
        </a>
      );
    }

    return (
      <Link
        to={href}
        className={`hover:text-[#0085E2] transition-colors flex items-center gap-1 ${className}`}
      >
        {item.label}
      </Link>
    );
  };

  const renderChildren = (children: MenuItem[]) => {
    return (
      <ul className="pl-4 mt-2 space-y-2 border-l border-gray-200">
        {children.map((child, index) => {
          return (
            <li key={index}>
              <div className="flex items-start gap-2">
                <ChevronRight className="w-4 h-4 mt-1 text-[#0085E2] shrink-0" />
                <div className="flex flex-col">
                  {renderLink(child, "text-gray-700 hover:text-[#0085E2]")}
                  {child.children &&
                    child.children.length > 0 &&
                    renderChildren(child.children)}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <PageBanner title="Sitemap" subTitle="Website Structure" />
        <div className="container mx-auto px-4 py-12 text-center text-gray-500">
          Loading sitemap...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white">
        <PageBanner title="Sitemap" subTitle="Website Structure" />
        <div className="container mx-auto px-4 py-12 text-center text-red-500">
          {error}
        </div>
      </div>
    );
  }

  // Additional routes not in the navbar menu
  const additionalSections: MenuItem[] = [
    {
      label: "Galleries & Media",
      children: [
        { label: "Photo Gallery", path: "/photo-gallery" },
        { label: "Press Gallery", path: "/press-gallery" },
        { label: "Video Gallery", path: "/video-gallery" },
      ],
    },
    {
      label: "Public Awareness",
      children: [
        { label: "Awareness Campaign", path: "/public-awareness/awareness-campaign" },
        { label: "Print Media Campaign", path: "/public-awareness/print-media" },
        { label: "SUP Ban Awareness Campaign", path: "/public-awareness/sup-ban" },
      ],
    },
    {
      label: "Waste Management",
      children: [
        { label: "Batteries", path: "/waste-management/batteries" },
        { label: "Biomedical Waste", path: "/waste-management/biomedical-waste" },
        { label: "Common Effluent Treatment Plant", path: "/waste-management/common-effluent-treatment-plant" },
        { label: "Construction & Demolition Waste", path: "/waste-management/construction-demolition-waste" },
        {
          label: "Electronic Waste",
          path: "/waste-management/electronic-waste",
          children: [
            { label: "Circulars", path: "/waste-management/electronic-waste/circulars-ewaste" },
            { label: "Minutes of Meeting (09-05-05)", path: "/waste-management/electronic-waste/minutes-meeting-09-05-05" },
            { label: "Minutes of Meeting (22-09-05)", path: "/waste-management/electronic-waste/minutes-meeting-22-09-05" },
            { label: "Office Order - Expert Group", path: "/waste-management/electronic-waste/office-order-formation-expert-group" },
          ],
        },
        { label: "End of Life Vehicles", path: "/waste-management/end-of-life-vehicles" },
        {
          label: "Fly Ash",
          path: "/waste-management/fly-ash",
          children: [
            { label: "Action Plan", path: "/waste-management/fly-ash/action-plan" },
            { label: "Compliance", path: "/waste-management/fly-ash/compliance" },
            { label: "Notification & Implementation", path: "/waste-management/fly-ash/notification-implementation" },
            { label: "Utilisation", path: "/waste-management/fly-ash/utilisation" },
          ],
        },
        {
          label: "Hazardous Waste",
          path: "/waste-management/hazardous-waste",
          children: [
            { label: "Registration", path: "/waste-management/hazardous-waste/registration" },
          ],
        },
        {
          label: "Plastic Waste",
          path: "/waste-management/plastic-waste",
          children: [
            { label: "Status of Registration", path: "/waste-management/plastic-waste/status-of-registration" },
          ],
        },
        { label: "Solid Waste", path: "/waste-management/solid-waste" },
      ],
    },
    {
      label: "Environmental Quality",
      children: [
        {
          label: "Air Quality",
          path: "/environmental-quality/air-quality",
          children: [
            { label: "Compliance", path: "/environmental-quality/air-quality/compliance" },
            { label: "Emission Inventory Reports", path: "/environmental-quality/air-quality/emission-inventory-reports" },
            { label: "Emission Study", path: "/environmental-quality/air-quality/emission-study" },
            { label: "Methods & Protocols", path: "/environmental-quality/air-quality/methods-protocols" },
            { label: "NCAP Documents", path: "/environmental-quality/air-quality/ncap-documents" },
            { label: "Related Documents", path: "/environmental-quality/air-quality/related-documents" },
          ],
        },
        {
          label: "Water Quality",
          path: "/environmental-quality/water-quality",
          children: [
            { label: "CPCB Guidelines", path: "/environmental-quality/water-quality/cpcb-guidelines" },
            { label: "Monitoring Network", path: "/environmental-quality/water-quality/monitoring-network" },
            { label: "Quality Standards", path: "/environmental-quality/water-quality/quality-standards" },
            { label: "Reports", path: "/environmental-quality/water-quality/reports" },
            { label: "River Action Plans", path: "/environmental-quality/water-quality/river-action-plans" },
          ],
        },
        { label: "Noise Pollution", path: "/environmental-quality/noise-pollution" },
      ],
    },
    {
      label: "Compliance & Enforcement",
      children: [
        { label: "Closure Direction Status", path: "/compliance-enforcement/closure-direction-status" },
        {
          label: "Legal Matters",
          children: [
            { label: "National Green Tribunal", path: "/compliance-enforcement/legal-matters/national-green-tribunal" },
            { label: "NGT Orders", path: "/compliance-enforcement/legal-matters/ngt-order" },
            { label: "Mumbai Bench - Water", path: "/compliance-enforcement/legal-matters/mumbaibench-water" },
            { label: "Mumbai Bench - Air", path: "/compliance-enforcement/legal-matters/mumbaibench-air" },
            { label: "Mumbai Bench - Noise", path: "/compliance-enforcement/legal-matters/mumbaibench-noise-pollution" },
            { label: "Mumbai Bench - Environment Impact", path: "/compliance-enforcement/legal-matters/mumbaibench-environment-impact" },
            { label: "Mumbai Bench - Administrative Matters", path: "/compliance-enforcement/legal-matters/mumbaibench-administrative-matters" },
            { label: "Mumbai Bench - Biomedical Waste", path: "/compliance-enforcement/legal-matters/mumbaibench-biomedical-waste" },
            { label: "Mumbai Bench - Sand Dredging", path: "/compliance-enforcement/legal-matters/mumbaibench-sand-dredging" },
            { label: "Nagpur Bench - Water Act", path: "/compliance-enforcement/legal-matters/nagpurbench-water-act" },
            { label: "Nagpur Bench - Air Act", path: "/compliance-enforcement/legal-matters/nagpurbench-air-act" },
            { label: "Nagpur Bench - Noise Pollution", path: "/compliance-enforcement/legal-matters/nagpurbench-noise-pollution" },
            { label: "Nagpur Bench - Hazardous Waste", path: "/compliance-enforcement/legal-matters/nagpurbench-hazardous-waste" },
            { label: "Nagpur Bench - Environment Rules", path: "/compliance-enforcement/legal-matters/nagpurbench-environment-rules" },
            { label: "Aurangabad Bench - Water Archive", path: "/compliance-enforcement/legal-matters/aurangabadbench-water-archive" },
            { label: "Aurangabad Bench - Noise Pollution", path: "/compliance-enforcement/legal-matters/aurangabadbench-noise-pollution" },
            { label: "Aurangabad Bench - Administrative Matters", path: "/compliance-enforcement/legal-matters/aurangabadbench-administration-matters" },
            { label: "Aurangabad Bench - Environment Rules", path: "/compliance-enforcement/legal-matters/aurangabadbench-environment-p-rules" },
            { label: "Appellate Water Act", path: "/compliance-enforcement/legal-matters/appellate-water-act" },
            { label: "First Appellate Authority", path: "/compliance-enforcement/legal-matters/first-appellate-authority" },
            { label: "Second Appellate Authority", path: "/compliance-enforcement/legal-matters/second-appellate-authority" },
            { label: "Coastal Regulation Zone", path: "/compliance-enforcement/legal-matters/coastal-regulation" },
            { label: "Solid Waste (2000)", path: "/compliance-enforcement/legal-matters/solidwaste-2000" },
            { label: "Regulating Mining Activities", path: "/compliance-enforcement/legal-matters/regulating-mining-activities" },
            { label: "Anti-Corruption", path: "/compliance-enforcement/legal-matters/anticorruption" },
            { label: "Service Matters", path: "/compliance-enforcement/legal-matters/service-matters" },
            { label: "Important Circulars", path: "/compliance-enforcement/legal-matters/important-circulars" },
            { label: "Metropolitan Magistrate", path: "/compliance-enforcement/legal-matters/metropolitan-magistrate" },
            { label: "Industrial Court", path: "/compliance-enforcement/legal-matters/industrial-court" },
          ],
        },
      ],
    },
    {
      label: "Consent Status",
      children: [
        { label: "Coal Mines", path: "/consent-status/coal-mines" },
        { label: "Amended Consents - Thermal", path: "/consent-status/amended-consents-thermal" },
        { label: "Accessing Consent", path: "/consent-status/accessing-consent" },
      ],
    },
    {
      label: "Reports & Committees",
      children: [
        { label: "Reports & Documents", path: "/reports-documents" },
        { label: "Action Plan Reports", path: "/actionplan-reports" },
        { label: "Compliance Report", path: "/compliance-report" },
        { label: "CEPI", path: "/cepi" },
        { label: "Pollution Index", path: "/pollution-index" },
        { label: "River Polluted Stretches", path: "/river-polluted-stretches" },
        { label: "CAC Meetings", path: "/cac-meetings" },
        { label: "CC Meetings", path: "/cc-meetings" },
        { label: "Technical Committee - By-Products", path: "/technical-committee-by-products" },
        { label: "Technical Committee - Pollution Load", path: "/technical-committee-pollution-load" },
        { label: "Industrial Cluster", path: "/industrial-cluster" },
      ],
    },
    {
      label: "Quick Access",
      children: [
        { label: "Contact Us", path: "/contact-us" },
        { label: "FAQ", path: "/faq" },
        { label: "Feedback", path: "/feedback" },
        { label: "RTS", path: "/rts" },
        { label: "Search Documents", path: "/search" },
        { label: "Visitors Dashboard", path: "/visitors-dashboard" },
        { label: "Online CEMS", path: "/online-cems" },
        { label: "Mission Life", path: "/missionlife" },
        { label: "Health & Environment", path: "/health-environment" },
        { label: "What's New", path: "/whats-new" },
        { label: "Events", path: "/events" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white font-helvetica">
      <PageBanner title="Sitemap" subTitle="Navigate through our website" />

      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {menuData.map((section, index) => (
            <div key={index} className="flex flex-col break-words">
              <h2 className="text-xl md:text-2xl font-bold text-[#0085E2] mb-4 pb-2 border-b border-gray-100">
                {renderLink(section, "hover:text-[#006bb3]")}
              </h2>
              {section.children && section.children.length > 0 ? (
                renderChildren(section.children)
              ) : (
                <p className="text-gray-400 italic text-sm">No sub-pages</p>
              )}
            </div>
          ))}
          {/* Additional sections not in the CMS menu */}
          {additionalSections.map((section, index) => (
            <div
              key={`additional-${index}`}
              className="flex flex-col break-words"
            >
              <h2 className="text-xl md:text-2xl font-bold text-[#0085E2] mb-4 pb-2 border-b border-gray-100">
                {section.label}
              </h2>
              {section.children && section.children.length > 0 ? (
                renderChildren(section.children)
              ) : (
                <p className="text-gray-400 italic text-sm">No sub-pages</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sitemap;
