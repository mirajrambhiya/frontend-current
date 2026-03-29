import { createFileRoute } from "@tanstack/react-router";
import Archive2023 from "@/pages/waste-management/solid-waste/archive-2023";

export const Route = createFileRoute(
  "/waste-management/solid-waste/archive/2023"
)({
  component: Archive2023,
});
