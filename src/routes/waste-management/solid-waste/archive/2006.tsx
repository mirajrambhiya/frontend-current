import { createFileRoute } from "@tanstack/react-router";
import Archive2006 from "@/pages/waste-management/solid-waste/archive-2006";

export const Route = createFileRoute(
  "/waste-management/solid-waste/archive/2006"
)({
  component: Archive2006,
});
