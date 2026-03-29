import { createFileRoute } from "@tanstack/react-router";
import DahiHandiPhotos from "@/pages/waste-management/solid-waste/dahi-handi-photos";

export const Route = createFileRoute(
  "/waste-management/solid-waste/dahi-handi-photos"
)({
  component: DahiHandiPhotos,
});
