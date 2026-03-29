import { createFileRoute } from "@tanstack/react-router";
import ChiefJudicialMagistrateFirstClass from "@/pages/compliance-enforcement/legal-matters/chief-judicial-magistrate-first-class";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/judicial-magistrate-first-class"
)({
  component: ChiefJudicialMagistrateFirstClass,
});
