import { createFileRoute } from "@tanstack/react-router";
import MOEFDirections from "@/pages/standing-orders/moefdirection";

export const Route = createFileRoute("/standing-orders/moefdirection")({
  component: MOEFDirections,
});
