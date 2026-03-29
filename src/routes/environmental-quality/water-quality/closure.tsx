import { createFileRoute } from "@tanstack/react-router";
import ClosureDirections from "@/pages/water-quality/closure";

export const Route = createFileRoute(
  "/environmental-quality/water-quality/closure"
)({
  component: ClosureDirections,
});
