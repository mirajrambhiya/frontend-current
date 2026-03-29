import { createFileRoute } from "@tanstack/react-router";
import AurangabadBenchAdministrationMatters from "@/pages/compliance-enforcement/legal-matters/aurangabadbench-administration-matters";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/aurangabadbench-administration-matters"
)({
  component: AurangabadBenchAdministrationMatters,
});
