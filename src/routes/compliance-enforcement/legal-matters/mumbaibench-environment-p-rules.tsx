import { createFileRoute } from "@tanstack/react-router";
import MumbaiEnvironmentPRules from "@/pages/compliance-enforcement/legal-matters/mumbaibench-environment-p-rules";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/mumbaibench-environment-p-rules"
)({
  component: MumbaiEnvironmentPRules,
});
