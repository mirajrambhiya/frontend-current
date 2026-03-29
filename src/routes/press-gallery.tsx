import { createFileRoute } from "@tanstack/react-router";
import PressGallery from "@/pages/press-gallery";

export const Route = createFileRoute("/press-gallery")({
  component: PressGallery,
});
