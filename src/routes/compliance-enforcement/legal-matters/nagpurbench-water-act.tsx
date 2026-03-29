import { createFileRoute } from "@tanstack/react-router";
import NagpurBenchWaterAct from "@/pages/compliance-enforcement/legal-matters/nagpurbench-water-act";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/nagpurbench-water-act"
)({
  component: NagpurBenchWaterAct,
});
