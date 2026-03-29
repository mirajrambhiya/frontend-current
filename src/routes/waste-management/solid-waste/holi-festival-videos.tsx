import { createFileRoute } from "@tanstack/react-router";
import HoliFestivalVideos from "@/pages/waste-management/solid-waste/holi-festival-videos";

export const Route = createFileRoute(
  "/waste-management/solid-waste/holi-festival-videos"
)({
  component: HoliFestivalVideos,
});
