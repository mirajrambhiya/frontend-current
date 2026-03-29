import { createFileRoute } from "@tanstack/react-router";
import EMCTraining from "@/pages/water-quality/EMCTraining";

export const Route = createFileRoute(
  "/environmental-quality/water-quality/emc-training"
)({
  component: EMCTraining,
});
