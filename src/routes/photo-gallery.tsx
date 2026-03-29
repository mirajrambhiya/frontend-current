import { createFileRoute } from "@tanstack/react-router";
import Gallery from "@/pages/gallery/gallery";

export const Route = createFileRoute("/photo-gallery")({
  component: Gallery,
});
