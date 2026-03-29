import { createFileRoute } from "@tanstack/react-router";
import RegulatingMiningActivities from "@/pages/compliance-enforcement/legal-matters/regulating-mining-activities";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/regulating-mining-activities"
)({
  component: RegulatingMiningActivities,
});
