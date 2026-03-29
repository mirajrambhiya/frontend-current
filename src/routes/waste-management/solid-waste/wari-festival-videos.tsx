import { createFileRoute } from "@tanstack/react-router";
import WariFestivalVideos from "@/pages/waste-management/solid-waste/wari-festival-videos";

export const Route = createFileRoute(
  "/waste-management/solid-waste/wari-festival-videos"
)({
  component: WariFestivalVideos,
});
