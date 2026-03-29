import { createFileRoute } from "@tanstack/react-router";
import StandingOrders from "@/pages/standing-orders/ImportantStandingOrders";

export const Route = createFileRoute(
  "/standing-orders/importantstandingorders"
)({
  component: StandingOrders,
});
