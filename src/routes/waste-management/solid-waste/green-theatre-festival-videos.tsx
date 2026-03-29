import { createFileRoute } from "@tanstack/react-router";
import GreenTheatreFestivalVideos from "@/pages/waste-management/solid-waste/green-theatre-festival-videos";

export const Route = createFileRoute(
  "/waste-management/solid-waste/green-theatre-festival-videos"
)({
  component: GreenTheatreFestivalVideos,
});
