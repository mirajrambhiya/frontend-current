import { createFileRoute } from "@tanstack/react-router";
import CRZClearance from "@/pages/standing-orders/crzclearance";

export const Route = createFileRoute("/standing-orders/crzclearance")({
  component: CRZClearance,
});
