import { createFileRoute } from "@tanstack/react-router";
import AnnualReport from "@/pages/navbanner-aboutus/AnnualReport";

export const Route = createFileRoute("/about/annualreport")({
  component: AnnualReport,
});
