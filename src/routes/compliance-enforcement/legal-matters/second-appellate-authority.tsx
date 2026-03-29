import { createFileRoute } from "@tanstack/react-router";
import SecondAppellateAuthority from "@/pages/compliance-enforcement/legal-matters/second-appellate-authority";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/second-appellate-authority"
)({
  component: SecondAppellateAuthority,
});
