import { createFileRoute } from "@tanstack/react-router";
import NgtOrder from "@/pages/compliance-enforcement/legal-matters/ngt-order";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/ngt-order"
)({
  component: NgtOrder,
});
