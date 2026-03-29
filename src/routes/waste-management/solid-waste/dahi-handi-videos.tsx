import { createFileRoute } from "@tanstack/react-router";
import DahiHandiVideos from "@/pages/waste-management/solid-waste/dahi-handi-videos";

export const Route = createFileRoute(
  "/waste-management/solid-waste/dahi-handi-videos"
)({
  component: DahiHandiVideos,
});
