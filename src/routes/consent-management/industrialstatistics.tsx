import { createFileRoute } from "@tanstack/react-router";
import IndustrialStatistics from "@/pages/consent-management/industrialstatistics";

export const Route = createFileRoute(
  "/consent-management/industrialstatistics"
)({
  component: IndustrialStatistics,
});
