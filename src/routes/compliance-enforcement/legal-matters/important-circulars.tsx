import { createFileRoute } from "@tanstack/react-router";
import ImportantCirculars from "@/pages/compliance-enforcement/legal-matters/important-circulars";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/important-circulars"
)({
  component: ImportantCirculars,
});
