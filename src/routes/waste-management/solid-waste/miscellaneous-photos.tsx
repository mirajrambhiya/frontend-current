import { createFileRoute } from "@tanstack/react-router";
import MiscellaneousPhotos from "@/pages/waste-management/solid-waste/miscellaneous-photos";

export const Route = createFileRoute(
  "/waste-management/solid-waste/miscellaneous-photos"
)({
  component: MiscellaneousPhotos,
});
