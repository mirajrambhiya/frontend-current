import { createFileRoute } from "@tanstack/react-router";
import MumbaiBenchAdministrativeMatters from "@/pages/compliance-enforcement/legal-matters/mumbaibench-administrative-matters";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/mumbaibench-administrative-matters"
)({
  component: MumbaiBenchAdministrativeMatters,
});
