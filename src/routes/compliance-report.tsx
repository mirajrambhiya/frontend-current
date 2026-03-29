import { createFileRoute } from "@tanstack/react-router";
import ComplianceReport from "@/components/ComplianceReport";

export const Route = createFileRoute("/compliance-report")({
  component: ComplianceReport,
});
