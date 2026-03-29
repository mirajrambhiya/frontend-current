import { createFileRoute } from "@tanstack/react-router";
import WorldEnvironmentDayVideos from "@/pages/waste-management/solid-waste/world-environment-day-videos";

export const Route = createFileRoute(
  "/waste-management/solid-waste/world-environment-day-videos"
)({
  component: WorldEnvironmentDayVideos,
});
