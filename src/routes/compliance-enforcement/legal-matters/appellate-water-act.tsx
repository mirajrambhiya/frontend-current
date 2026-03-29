import { createFileRoute } from "@tanstack/react-router";
import AppellateWaterAct from "@/pages/compliance-enforcement/legal-matters/appellate-water-act";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/appellate-water-act"
)({
  component: AppellateWaterAct,
});
