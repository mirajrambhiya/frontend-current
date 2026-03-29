import { createFileRoute } from "@tanstack/react-router";
import HoliFestivalPhotos from "@/pages/waste-management/solid-waste/holi-festival-photos";

export const Route = createFileRoute(
  "/waste-management/solid-waste/holi-festival-photos"
)({
  component: HoliFestivalPhotos,
});
