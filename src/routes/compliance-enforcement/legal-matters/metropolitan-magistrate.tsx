import { createFileRoute } from "@tanstack/react-router";
import MetropolitanMagistrate from "@/pages/compliance-enforcement/legal-matters/metropolitan-magistrate";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/metropolitan-magistrate"
)({
  component: MetropolitanMagistrate,
});
