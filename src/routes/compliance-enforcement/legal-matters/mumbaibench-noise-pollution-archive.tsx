import { createFileRoute } from "@tanstack/react-router";
import NoisePollutionArchive from "@/pages/compliance-enforcement/legal-matters/mumbaibench-noise-pollution-archive";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/mumbaibench-noise-pollution-archive"
)({
  component: NoisePollutionArchive,
});
