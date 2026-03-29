import { createFileRoute } from "@tanstack/react-router";
import CPCBDirections from "@/pages/standing-orders/cpcbdirection";

export const Route = createFileRoute("/standing-orders/cpcbdirection")({
  component: CPCBDirections,
});
