import { createFileRoute } from "@tanstack/react-router";
import Strengthening from "@/pages/air-quality/Strengthening";

export const Route = createFileRoute(
  "/environmental-quality/air-quality/strengthening"
)({
  component: Strengthening,
});
