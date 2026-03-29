import { createFileRoute } from "@tanstack/react-router";
import CivilJudge from "@/pages/compliance-enforcement/legal-matters/chief-civil-judge";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/civil-judge"
)({
  component: CivilJudge,
});
