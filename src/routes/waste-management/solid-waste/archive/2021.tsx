import { createFileRoute } from "@tanstack/react-router";
import Archive2021 from "@/pages/waste-management/solid-waste/archive-2021";

export const Route = createFileRoute(
  "/waste-management/solid-waste/archive/2021"
)({
  component: Archive2021,
});
