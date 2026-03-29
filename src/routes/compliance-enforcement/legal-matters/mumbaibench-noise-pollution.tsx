import { createFileRoute } from "@tanstack/react-router";
import MumbaiBenchNoise from "@/pages/compliance-enforcement/legal-matters/mumbaibench-noise";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/mumbaibench-noise-pollution"
)({
  component: MumbaiBenchNoise,
});
