import { createFileRoute } from "@tanstack/react-router";
import AurangabadBenchNoisePollution from "@/pages/compliance-enforcement/legal-matters/aurangabadbench-noise-pollution";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/aurangabadbench-noise-pollution"
)({
  component: AurangabadBenchNoisePollution,
});
