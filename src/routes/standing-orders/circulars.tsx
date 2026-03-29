import { createFileRoute } from "@tanstack/react-router";
import Circulars from "@/pages/standing-orders/circulars";

export const Route = createFileRoute("/standing-orders/circulars")({
  component: Circulars,
});
