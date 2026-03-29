import { createFileRoute } from "@tanstack/react-router";
import TechnicalCommitteeByProducts from "@/pages/technicalCommitteeByProducts";

export const Route = createFileRoute("/technical-committee")({
  component: TechnicalCommitteeByProducts,
});
