import { createFileRoute } from "@tanstack/react-router";
import EnvironmentalLawsArchive from "@/pages/compliance-enforcement/legal-matters/environmental-laws-archive";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/environmental-laws-archive"
)({
  component: EnvironmentalLawsArchive,
});
