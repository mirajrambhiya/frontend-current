import { createFileRoute } from "@tanstack/react-router";
import CoastalRegulation from "@/pages/compliance-enforcement/legal-matters/coastal-regulation";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/coastal-regulation"
)({
  component: CoastalRegulation,
});
