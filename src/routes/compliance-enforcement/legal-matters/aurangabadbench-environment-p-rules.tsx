import { createFileRoute } from "@tanstack/react-router";
import AurangabadBenchEnvironmentPRules from "@/pages/compliance-enforcement/legal-matters/aurangabadbench-environment-p-rules";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/aurangabadbench-environment-p-rules"
)({
  component: AurangabadBenchEnvironmentPRules,
});
