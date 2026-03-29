import { createFileRoute } from "@tanstack/react-router";
import OldStatisticalDetails from "@/pages/compliance-enforcement/legal-matters/old-statistical-details";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/old-statistical-details"
)({
  component: OldStatisticalDetails,
});
