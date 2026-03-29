import { createFileRoute } from "@tanstack/react-router";
import AntiCorruption from "@/pages/compliance-enforcement/legal-matters/anticorruption";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/anticorruption"
)({
  component: AntiCorruption,
});
