import { createFileRoute } from "@tanstack/react-router";
import RiverPollutedStretches from "@/pages/river-polluted-stretches";

export const Route = createFileRoute("/river-polluted-stretches")({
  component: RiverPollutedStretches,
});
