import { createFileRoute } from "@tanstack/react-router";
import StateGovtDirections from "@/pages/standing-orders/stategovtdirection";

export const Route = createFileRoute("/standing-orders/stategovtdirection")({
  component: StateGovtDirections,
});
