import { createFileRoute } from "@tanstack/react-router";
import AurangabadBenchWaterArchive from "@/pages/compliance-enforcement/legal-matters/aurangabadbench-water-archive";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/aurangabadbench-water-archive"
)({
  component: AurangabadBenchWaterArchive,
});
