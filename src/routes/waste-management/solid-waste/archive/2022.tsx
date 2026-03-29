import { createFileRoute } from "@tanstack/react-router";
import Archive2022 from "@/pages/waste-management/solid-waste/archive-2022";

export const Route = createFileRoute(
  "/waste-management/solid-waste/archive/2022"
)({
  component: Archive2022,
});
