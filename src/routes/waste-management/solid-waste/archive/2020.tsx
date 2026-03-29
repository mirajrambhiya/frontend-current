import { createFileRoute } from "@tanstack/react-router";
import Archive2020 from "@/pages/waste-management/solid-waste/archive-2020";

export const Route = createFileRoute(
  "/waste-management/solid-waste/archive/2020"
)({
  component: Archive2020,
});
