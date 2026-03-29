import { createFileRoute } from "@tanstack/react-router";
import GreenTheatreFestivalPhotos from "@/pages/waste-management/solid-waste/green-theatre-festival-photos";

export const Route = createFileRoute(
  "/waste-management/solid-waste/green-theatre-festival-photos"
)({
  component: GreenTheatreFestivalPhotos,
});
