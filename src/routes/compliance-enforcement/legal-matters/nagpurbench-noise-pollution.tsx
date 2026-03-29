import { createFileRoute } from "@tanstack/react-router";
import NagpurBenchNoisePollution from "@/pages/compliance-enforcement/legal-matters/nagpurbench-noise-pollution";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/nagpurbench-noise-pollution"
)({
  component: NagpurBenchNoisePollution,
});
