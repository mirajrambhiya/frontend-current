import { createFileRoute } from "@tanstack/react-router";
import FirstAppellateAuthority from "@/pages/compliance-enforcement/legal-matters/first-appellate-authority";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/first-appellate-authority"
)({
  component: FirstAppellateAuthority,
});
