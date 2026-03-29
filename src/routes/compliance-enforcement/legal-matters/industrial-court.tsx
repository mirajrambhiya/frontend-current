import { createFileRoute } from "@tanstack/react-router";
import IndustrialCourt from "@/pages/compliance-enforcement/legal-matters/industrial-court";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/industrial-court"
)({
  component: IndustrialCourt,
});
