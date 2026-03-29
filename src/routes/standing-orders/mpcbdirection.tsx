import { createFileRoute } from "@tanstack/react-router";
import MPCBDirections from "@/pages/standing-orders/mpcbdirection";

export const Route = createFileRoute("/standing-orders/mpcbdirection")({
  component: MPCBDirections,
});
