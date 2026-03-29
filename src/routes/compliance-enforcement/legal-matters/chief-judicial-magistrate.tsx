import { createFileRoute } from "@tanstack/react-router";
import ChiefJudicialMagistrate from "@/pages/compliance-enforcement/legal-matters/chief-judicial-magistrate";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/chief-judicial-magistrate"
)({
  component: ChiefJudicialMagistrate,
});
