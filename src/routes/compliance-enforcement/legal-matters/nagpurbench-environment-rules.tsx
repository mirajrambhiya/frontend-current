import { createFileRoute } from "@tanstack/react-router";
import NagpurBenchEnvironmentRules from "@/pages/compliance-enforcement/legal-matters/nagpurbench-environment-rules";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/nagpurbench-environment-rules"
)({
  component: NagpurBenchEnvironmentRules,
});
