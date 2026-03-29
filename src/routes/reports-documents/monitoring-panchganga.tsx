import { createFileRoute } from "@tanstack/react-router";
import MonitoringPanchganga from "@/pages/monitoring-panchganga";

export const Route = createFileRoute(
  "/reports-documents/monitoring-panchganga"
)({
  component: MonitoringPanchganga,
});
