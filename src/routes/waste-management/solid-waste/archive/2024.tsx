import { createFileRoute } from "@tanstack/react-router";
import Archive2024 from "@/pages/waste-management/solid-waste/archive-2024";

export const Route = createFileRoute(
  "/waste-management/solid-waste/archive/2024"
)({
  component: Archive2024,
});
