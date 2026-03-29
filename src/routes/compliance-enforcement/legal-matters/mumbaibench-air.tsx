import { createFileRoute } from "@tanstack/react-router";
import MumbaiBenchAir from "@/pages/compliance-enforcement/legal-matters/mumbaibench-air";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/mumbaibench-air"
)({
  component: MumbaiBenchAir,
});
