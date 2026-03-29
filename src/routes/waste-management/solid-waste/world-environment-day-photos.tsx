import { createFileRoute } from "@tanstack/react-router";
import WorldEnvironmentDayPhotos from "@/pages/waste-management/solid-waste/world-environment-day-photos";

export const Route = createFileRoute(
  "/waste-management/solid-waste/world-environment-day-photos"
)({
  component: WorldEnvironmentDayPhotos,
});
