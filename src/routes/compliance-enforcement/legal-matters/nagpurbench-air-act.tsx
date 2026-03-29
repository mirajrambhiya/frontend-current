import { createFileRoute } from "@tanstack/react-router";
import NagpurBenchAirAct from "@/pages/compliance-enforcement/legal-matters/nagpurbench-air-act";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/nagpurbench-air-act"
)({
  component: NagpurBenchAirAct,
});
