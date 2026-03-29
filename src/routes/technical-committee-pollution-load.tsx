import { createFileRoute } from "@tanstack/react-router";
import TechnicalCommitteePollutionLoad from "@/pages/technicalCommitteePollutionLoad";

export const Route = createFileRoute("/technical-committee-pollution-load")({
  component: TechnicalCommitteePollutionLoad,
});
