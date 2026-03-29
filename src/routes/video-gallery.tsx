import { createFileRoute } from "@tanstack/react-router";
import VideoGallery from "@/pages/video-gallery";

export const Route = createFileRoute("/video-gallery")({
  component: VideoGallery,
});
