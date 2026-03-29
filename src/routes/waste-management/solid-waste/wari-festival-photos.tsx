import { createFileRoute } from "@tanstack/react-router";
import WariFestivalPhotos from "@/pages/waste-management/solid-waste/wari-festival-photos";

export const Route = createFileRoute(
  "/waste-management/solid-waste/wari-festival-photos"
)({
  component: WariFestivalPhotos,
});
