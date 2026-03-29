import { createFileRoute } from "@tanstack/react-router";
import MumbaiBenchWater from "@/pages/compliance-enforcement/legal-matters/mumbaibench-water";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/mumbaibench-water"
)({
  component: MumbaiBenchWater,
});
