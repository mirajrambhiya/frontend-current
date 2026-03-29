import { createFileRoute } from "@tanstack/react-router";
import MumbaiBenchEnvironmentImpact from "@/pages/compliance-enforcement/legal-matters/mumbaibench-environment-impact";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/mumbaibench-environment-impact"
)({
  component: MumbaiBenchEnvironmentImpact,
});
