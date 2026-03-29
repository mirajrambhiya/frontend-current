import { createFileRoute } from "@tanstack/react-router";
import BiomedicalArchive from "@/pages/compliance-enforcement/legal-matters/biomedical-archive";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/biomedical-archive"
)({
  component: BiomedicalArchive,
});
