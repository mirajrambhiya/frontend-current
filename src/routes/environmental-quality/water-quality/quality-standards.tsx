import { createFileRoute } from "@tanstack/react-router";
import QualityStandards from "@/pages/water-quality/QualityStandards";

export const Route = createFileRoute(
  "/environmental-quality/water-quality/quality-standards"
)({
  component: QualityStandards,
});
