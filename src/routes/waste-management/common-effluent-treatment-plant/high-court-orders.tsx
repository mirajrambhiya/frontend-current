import { createFileRoute } from "@tanstack/react-router";
import HighCourtOrders from "@/pages/waste-management/effluent-plant/highcourtorders";

export const Route = createFileRoute(
  "/waste-management/common-effluent-treatment-plant/high-court-orders"
)({
  component: HighCourtOrders,
});
