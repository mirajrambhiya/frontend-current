import { createFileRoute } from "@tanstack/react-router";
import MumbaiBenchWaterArchive from "@/pages/compliance-enforcement/legal-matters/mumbaibench-water-archive";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/mumbaibench-water-archive"
)({
  component: MumbaiBenchWaterArchive,
});
