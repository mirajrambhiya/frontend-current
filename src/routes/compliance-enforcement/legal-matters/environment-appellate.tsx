import { createFileRoute } from "@tanstack/react-router";
import EnvironmentAppellate from "@/pages/compliance-enforcement/legal-matters/environment-appellate";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/environment-appellate"
)({
  component: EnvironmentAppellate,
});
