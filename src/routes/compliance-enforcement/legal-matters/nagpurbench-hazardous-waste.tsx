import { createFileRoute } from "@tanstack/react-router";
import NagpurBenchHazardousWaste from "@/pages/compliance-enforcement/legal-matters/nagpurbench-hazardous-waste";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/nagpurbench-hazardous-waste"
)({
  component: NagpurBenchHazardousWaste,
});
