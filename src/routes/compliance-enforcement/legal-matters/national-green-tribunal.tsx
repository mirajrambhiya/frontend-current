import { createFileRoute } from "@tanstack/react-router";
import NationalGreenTribunal from "@/pages/compliance-enforcement/legal-matters/nationalgreentribunal";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/national-green-tribunal"
)({
  component: NationalGreenTribunal,
});
