import { createFileRoute } from "@tanstack/react-router";
import Archive2008 from "@/pages/waste-management/solid-waste/archive-2008";

export const Route = createFileRoute(
  "/waste-management/solid-waste/archive/2008"
)({
  component: Archive2008,
});
