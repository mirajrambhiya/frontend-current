import { createFileRoute } from "@tanstack/react-router";
import AppellateWaterActArchive from "@/pages/compliance-enforcement/legal-matters/appellate-water-act-archive";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/appellate-water-act-archive"
)({
  component: AppellateWaterActArchive,
});
