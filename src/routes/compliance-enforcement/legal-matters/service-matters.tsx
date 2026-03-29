import { createFileRoute } from "@tanstack/react-router";
import ServiceMatters from "@/pages/compliance-enforcement/legal-matters/service-matters";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/service-matters"
)({
  component: ServiceMatters,
});
